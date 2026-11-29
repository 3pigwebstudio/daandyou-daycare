CREATE TABLE IF NOT EXISTS media_assets (
  key TEXT PRIMARY KEY,
  url TEXT NOT NULL UNIQUE,
  original_name TEXT NOT NULL DEFAULT '',
  content_type TEXT NOT NULL DEFAULT 'application/octet-stream',
  size_bytes INTEGER NOT NULL DEFAULT 0,
  attached INTEGER NOT NULL DEFAULT 0 CHECK (attached IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_media_assets_attached_created
  ON media_assets (attached, created_at);
