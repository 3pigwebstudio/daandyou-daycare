type ContentType = 'news' | 'meal' | 'gallery';
type ContentStatus = 'draft' | 'published';

interface D1Result<T> { results?: T[]; success: boolean; }
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
}
interface D1DatabaseLike { prepare(query: string): D1Statement; }
interface R2ObjectLike { body: ReadableStream; httpMetadata?: { contentType?: string }; }
interface R2BucketLike {
  get(key: string): Promise<R2ObjectLike | null>;
  put(key: string, value: ArrayBuffer, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  delete(key: string): Promise<void>;
}
interface AssetsLike { fetch(request: Request): Promise<Response>; }

interface Env {
  ASSETS: AssetsLike;
  DB: D1DatabaseLike;
  MEDIA: R2BucketLike;
  ADMIN_API_KEY: string;
}

interface ContentRow {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  summary: string;
  body: string;
  event_date: string;
  status: ContentStatus;
  cover_image: string | null;
  data_json: string;
  created_at: string;
  updated_at: string;
}

interface MediaAssetRow {
  key: string;
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

const safeJson = (value: string) => {
  try { return JSON.parse(value) as unknown; } catch { return {}; }
};

const mediaKeyFromUrl = (value: string) => {
  if (!value.startsWith('/media/')) return null;
  const key = decodeURIComponent(value.slice('/media/'.length));
  return key && !key.includes('..') ? key : null;
};

const extractMediaUrls = (coverImage: string | null, dataJson: string) => {
  const urls = new Set<string>();
  if (coverImage && mediaKeyFromUrl(coverImage)) urls.add(coverImage);
  const data = safeJson(dataJson);
  if (data && typeof data === 'object' && 'images' in data && Array.isArray(data.images)) {
    data.images.forEach((value) => {
      if (typeof value === 'string' && mediaKeyFromUrl(value)) urls.add(value);
    });
  }
  return urls;
};

const isMediaReferenced = async (env: Env, url: string) => {
  const row = await env.DB.prepare(
    'SELECT id FROM content_items WHERE cover_image = ? OR instr(data_json, ?) > 0 LIMIT 1',
  ).bind(url, url).first<{ id: string }>();
  return Boolean(row);
};

const markMediaAttached = async (env: Env, urls: Iterable<string>) => {
  for (const url of urls) {
    const key = mediaKeyFromUrl(url);
    if (!key) continue;
    try {
      await env.DB.prepare('UPDATE media_assets SET attached = 1 WHERE key = ?').bind(key).run();
    } catch (error) {
      console.error('사진 연결 상태를 기록하지 못했습니다.', error);
    }
  }
};

const deleteMediaIfUnused = async (env: Env, url: string) => {
  const key = mediaKeyFromUrl(url);
  if (!key || await isMediaReferenced(env, url)) return false;
  await env.MEDIA.delete(key);
  await env.DB.prepare('DELETE FROM media_assets WHERE key = ?').bind(key).run();
  return true;
};

const cleanupMediaUrls = async (env: Env, urls: Iterable<string>) => {
  for (const url of urls) {
    try {
      await deleteMediaIfUnused(env, url);
    } catch (error) {
      console.error('미사용 사진을 정리하지 못했습니다.', error);
    }
  }
};

const cleanupOrphanedMedia = async (env: Env) => {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const result = await env.DB.prepare(
    'SELECT key FROM media_assets WHERE attached = 0 AND created_at < ? ORDER BY created_at ASC LIMIT 100',
  ).bind(cutoff).all<MediaAssetRow>();
  let deleted = 0;
  for (const asset of result.results || []) {
    const url = `/media/${asset.key}`;
    if (await isMediaReferenced(env, url)) {
      await env.DB.prepare('UPDATE media_assets SET attached = 1 WHERE key = ?').bind(asset.key).run();
      continue;
    }
    await env.MEDIA.delete(asset.key);
    await env.DB.prepare('DELETE FROM media_assets WHERE key = ?').bind(asset.key).run();
    deleted += 1;
  }
  console.log(`미사용 사진 자동 정리 완료: ${deleted}개 삭제`);
};

const serializeRow = (row: ContentRow) => ({
  id: row.id,
  type: row.type,
  title: row.title,
  slug: row.slug,
  summary: row.summary,
  body: row.body,
  eventDate: row.event_date,
  status: row.status,
  coverImage: row.cover_image,
  data: safeJson(row.data_json),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const isContentType = (value: unknown): value is ContentType => ['news', 'meal', 'gallery'].includes(String(value));
const isContentStatus = (value: unknown): value is ContentStatus => ['draft', 'published'].includes(String(value));
const makeSlug = (value: string) => value
  .normalize('NFKD')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9가-힣]+/g, '-')
  .replace(/^-|-$/g, '')
  .slice(0, 80) || crypto.randomUUID().slice(0, 8);

const authorized = (request: Request, env: Env) => {
  const accessEmail = request.headers.get('cf-access-authenticated-user-email');
  if (accessEmail) return true;
  const supplied = request.headers.get('x-admin-key') || '';
  const expected = env.ADMIN_API_KEY || '';
  if (!supplied || !expected || supplied.length !== expected.length) return false;
  let mismatch = 0;
  for (let index = 0; index < supplied.length; index += 1) mismatch |= supplied.charCodeAt(index) ^ expected.charCodeAt(index);
  return mismatch === 0;
};

const parsePayload = async (request: Request) => {
  const payload = await request.json() as Record<string, unknown>;
  const type = payload.type;
  const status = payload.status;
  const title = String(payload.title || '').trim();
  const eventDate = String(payload.eventDate || '').trim();
  if (!isContentType(type) || !isContentStatus(status) || !title || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    throw new Error('필수 입력값을 확인해 주세요.');
  }
  return {
    type,
    status,
    title,
    slug: makeSlug(String(payload.slug || title)),
    summary: String(payload.summary || '').trim(),
    body: String(payload.body || '').trim(),
    eventDate,
    coverImage: payload.coverImage ? String(payload.coverImage) : null,
    dataJson: JSON.stringify(payload.data && typeof payload.data === 'object' ? payload.data : {}),
  };
};

async function handlePublicContent(request: Request, env: Env, pathname: string): Promise<Response> {
  const url = new URL(request.url);
  if (pathname === '/api/content') {
    const type = url.searchParams.get('type');
    const limit = Math.min(Math.max(Number(url.searchParams.get('limit') || 50), 1), 100);
    if (type && !isContentType(type)) return json({ error: '잘못된 콘텐츠 유형입니다.' }, 400);
    const statement = type
      ? env.DB.prepare('SELECT * FROM content_items WHERE status = ? AND type = ? ORDER BY event_date DESC, created_at DESC LIMIT ?').bind('published', type, limit)
      : env.DB.prepare('SELECT * FROM content_items WHERE status = ? ORDER BY event_date DESC, created_at DESC LIMIT ?').bind('published', limit);
    const result = await statement.all<ContentRow>();
    return json({ items: (result.results || []).map(serializeRow) });
  }
  const slug = decodeURIComponent(pathname.replace('/api/content/', ''));
  const row = await env.DB.prepare('SELECT * FROM content_items WHERE status = ? AND slug = ? LIMIT 1').bind('published', slug).first<ContentRow>();
  return row ? json({ item: serializeRow(row) }) : json({ error: '콘텐츠를 찾을 수 없습니다.' }, 404);
}

async function handleAdmin(request: Request, env: Env, pathname: string): Promise<Response> {
  if (!authorized(request, env)) return json({ error: '관리자 인증이 필요합니다.' }, 401);
  if (pathname === '/api/admin/session') return json({ authenticated: true });

  if (pathname === '/api/admin/content' && request.method === 'GET') {
    const result = await env.DB.prepare('SELECT * FROM content_items ORDER BY event_date DESC, updated_at DESC').all<ContentRow>();
    return json({ items: (result.results || []).map(serializeRow) });
  }

  if (pathname === '/api/admin/content' && request.method === 'POST') {
    try {
      const item = await parsePayload(request);
      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      await env.DB.prepare(`INSERT INTO content_items
        (id, type, title, slug, summary, body, event_date, status, cover_image, data_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(id, item.type, item.title, item.slug, item.summary, item.body, item.eventDate, item.status, item.coverImage, item.dataJson, now, now).run();
      await markMediaAttached(env, extractMediaUrls(item.coverImage, item.dataJson));
      return json({ id, slug: item.slug }, 201);
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : '저장하지 못했습니다.' }, 400);
    }
  }

  const contentMatch = pathname.match(/^\/api\/admin\/content\/([^/]+)$/);
  if (contentMatch) {
    const id = decodeURIComponent(contentMatch[1]!);
    if (request.method === 'PUT') {
      try {
        const previous = await env.DB.prepare('SELECT * FROM content_items WHERE id = ? LIMIT 1').bind(id).first<ContentRow>();
        if (!previous) return json({ error: '수정할 항목을 찾을 수 없습니다.' }, 404);
        const item = await parsePayload(request);
        const previousUrls = extractMediaUrls(previous.cover_image, previous.data_json);
        const nextUrls = extractMediaUrls(item.coverImage, item.dataJson);
        await env.DB.prepare(`UPDATE content_items SET
          type = ?, title = ?, slug = ?, summary = ?, body = ?, event_date = ?, status = ?, cover_image = ?, data_json = ?, updated_at = ?
          WHERE id = ?`)
          .bind(item.type, item.title, item.slug, item.summary, item.body, item.eventDate, item.status, item.coverImage, item.dataJson, new Date().toISOString(), id).run();
        await markMediaAttached(env, nextUrls);
        await cleanupMediaUrls(env, [...previousUrls].filter((url) => !nextUrls.has(url)));
        return json({ id, slug: item.slug });
      } catch (error) {
        return json({ error: error instanceof Error ? error.message : '수정하지 못했습니다.' }, 400);
      }
    }
    if (request.method === 'DELETE') {
      const previous = await env.DB.prepare('SELECT * FROM content_items WHERE id = ? LIMIT 1').bind(id).first<ContentRow>();
      if (!previous) return json({ error: '삭제할 항목을 찾을 수 없습니다.' }, 404);
      const previousUrls = extractMediaUrls(previous.cover_image, previous.data_json);
      await env.DB.prepare('DELETE FROM content_items WHERE id = ?').bind(id).run();
      await cleanupMediaUrls(env, previousUrls);
      return json({ deleted: true });
    }
  }

  if (pathname === '/api/admin/upload' && request.method === 'POST') {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File) || !file.type.startsWith('image/')) return json({ error: '이미지 파일을 선택해 주세요.' }, 400);
    if (file.size > 8 * 1024 * 1024) return json({ error: '사진은 한 장당 8MB 이하여야 합니다.' }, 400);
    const extension = (file.name.split('.').pop() || 'jpg').replace(/[^a-z0-9]/gi, '').toLowerCase();
    const key = `content/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${extension}`;
    const url = `/media/${key}`;
    await env.MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
    try {
      await env.DB.prepare(`INSERT INTO media_assets
        (key, url, original_name, content_type, size_bytes, attached, created_at)
        VALUES (?, ?, ?, ?, ?, 0, ?)`)
        .bind(key, url, file.name, file.type, file.size, new Date().toISOString()).run();
    } catch (error) {
      await env.MEDIA.delete(key);
      throw error;
    }
    return json({ key, url }, 201);
  }

  const mediaMatch = pathname.match(/^\/api\/admin\/media\/(.+)$/);
  if (mediaMatch && request.method === 'DELETE') {
    const key = decodeURIComponent(mediaMatch[1]!);
    if (!key || key.includes('..')) return json({ error: '잘못된 사진 경로입니다.' }, 400);
    const url = `/media/${key}`;
    if (await isMediaReferenced(env, url)) return json({ error: '사용 중인 사진은 삭제할 수 없습니다.' }, 409);
    await env.MEDIA.delete(key);
    await env.DB.prepare('DELETE FROM media_assets WHERE key = ?').bind(key).run();
    return json({ deleted: true });
  }

  return json({ error: '지원하지 않는 관리 요청입니다.' }, 404);
}

async function handleMedia(env: Env, pathname: string): Promise<Response> {
  const key = decodeURIComponent(pathname.replace('/media/', ''));
  if (!key || key.includes('..')) return new Response('Not found', { status: 404 });
  const object = await env.MEDIA.get(key);
  if (!object) return new Response('Not found', { status: 404 });
  return new Response(object.body, {
    headers: {
      'content-type': object.httpMetadata?.contentType || 'application/octet-stream',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith('/api/admin/')) return await handleAdmin(request, env, url.pathname);
      if (url.pathname === '/api/content' || url.pathname.startsWith('/api/content/')) return await handlePublicContent(request, env, url.pathname);
      if (url.pathname.startsWith('/media/')) return await handleMedia(env, url.pathname);
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error(error);
      return json({ error: '서버 처리 중 문제가 발생했습니다.' }, 500);
    }
  },
  async scheduled(_controller: unknown, env: Env, context: { waitUntil(promise: Promise<unknown>): void }) {
    context.waitUntil(cleanupOrphanedMedia(env));
  },
};
