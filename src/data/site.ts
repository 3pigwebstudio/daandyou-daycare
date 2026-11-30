export interface Program {
  index: string;
  overline: string;
  title: string;
  description: string;
  proof: string;
  topic: string;
  image?: MediaAsset;
  gallery: MediaAsset[];
}

export type MediaStatus = 'concept' | 'provided' | 'final';

export interface MediaAsset {
  src: string;
  alt: string;
  status: MediaStatus;
  caption?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  field: string;
  name: string;
  role: string;
  expertise: string;
}

export interface DailyMoment {
  index: string;
  label: string;
  title: string;
  description: string;
}

export const center = {
  name: '강서다앤유재활 데이케어센터',
  shortName: '강서다앤유재활 데이케어센터',
  description:
    '재활 전문기업 다앤유가 운영하는 서울 강서구의 강서다앤유재활 데이케어센터입니다. 데이터 기반 보행·낙상 기능훈련, LSVT BIG 기반 파킨슨 재활운동, 연하 기능 운동, 작업치료사 맞춤형 인지재활을 제공합니다.',
  logoUrl: 'https://cdn.imweb.me/thumbnail/20251118/380d41f33f811.png',
  websiteUrl: 'https://daandyou.com/',
  publicUrl: 'https://dnucare.co.kr/',
  phone: '02-3665-6660',
  secondaryPhone: '010-6614-3660',
  address: '서울특별시 강서구 공항대로 329, 7층',
  postalCode: '07591',
  hours: '월–금 08:00–19:00 · 토 08:00–17:00',
  transportArea: '강서구 전역 및 인접 양천구',
  mapEmbedEnabled: true,
} as const;

export const media = {
  hero: {
    src: '/images/activity-group-exercise.jpg',
    alt: '강서다앤유재활 데이케어센터에서 어르신들이 직원과 함께 신체활동에 참여하는 모습',
    status: 'final',
  },
  signage: {
    src: '/images/center-signage.jpg',
    alt: '강서다앤유재활 데이케어센터의 실내 브랜드 간판',
    status: 'final',
  },
  mealSupport: {
    src: '/images/activity-meal-support.jpg',
    alt: '강서다앤유재활 데이케어센터에서 직원이 어르신의 편안한 식사 참여를 돕는 모습',
    status: 'final',
  },
  swallow: {
    src: '/images/gallery/oral-support.jpg',
    alt: '강서다앤유재활 데이케어센터에서 작업치료사가 어르신의 얼굴과 구강 움직임을 살피는 모습',
    status: 'final',
  },
  movement: {
    src: '/images/gallery/balance-course.jpg',
    alt: '강서다앤유재활 데이케어센터에서 어르신이 다리를 높이 들어 장애물을 넘는 보행훈련 모습',
    status: 'final',
  },
  cognition: {
    src: '/images/activity-cognitive-tablet.jpg',
    alt: '강서다앤유재활 데이케어센터에서 직원과 어르신이 태블릿을 활용한 인지활동에 참여하는 모습',
    status: 'final',
  },
  daycareLife: {
    src: '/images/activity-social-movement.jpg',
    alt: '강서다앤유재활 데이케어센터에서 어르신들이 함께 웃으며 소그룹 신체활동에 참여하는 모습',
    status: 'final',
  },
} satisfies Record<string, MediaAsset>;

export const contact = {
  displayPhone: center.phone,
  dialPhone: center.phone.replace(/[^0-9+]/g, ''),
  secondaryDisplayPhone: center.secondaryPhone,
  secondaryDialPhone: center.secondaryPhone.replace(/[^0-9+]/g, ''),
  isProvisional: false,
} as const;

export const team: TeamMember[] = [
  {
    field: 'REPRESENTATIVE',
    name: '윤선영',
    role: '대표자',
    expertise: '요양보호사·장애인활동지원사 등 장기요양 실무 15년 이상 현장경력',
  },
  {
    field: 'DIRECTOR',
    name: '권혜진',
    role: '시설장',
    expertise: '대학병원·장기요양기관 작업치료 14년 경력, ㈜다앤유 재활전문기업 운영이사 경력',
  },
  {
    field: 'ADMINISTRATION',
    name: '이종수',
    role: '사무국장 · 사회복지사',
    expertise: '서강대학교 경영학 전공, HR자산운용 경영관리 총괄 경력',
  },
  {
    field: 'REHABILITATION',
    name: '원예은',
    role: '재활간호팀장 · 작업치료사',
    expertise: '재활병원·지역사회 방문재활 작업치료 10년 경력',
  },
  {
    field: 'NURSING',
    name: '정경희',
    role: '간호사',
    expertise: '고려대학교 구로병원 암병동 간호사 경력',
  },
];

export const programs: Program[] = [
  {
    index: '01',
    overline: 'GAIT DATA & FALL PREVENTION',
    title: '데이터 기반 보행·낙상 기능훈련',
    description: '이센케어 보행측정기로 무릎 움직임과 보행 패턴을 주기적으로 살펴 개인별 보행·균형 활동을 계획합니다.',
    proof: '보행 분석 · 주기적 측정 · 맞춤 기능훈련',
    topic: '보행 · 균형 · 낙상 예방',
    image: media.movement,
    gallery: [
      { ...media.movement, caption: '다리를 높이 들어 장애물을 넘는 보행훈련' },
      { src: '/images/gallery/walking-practice.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 보행선을 따라 걷는 모습', status: 'final', caption: '안전하게 보행선을 따라 걷습니다.' },
      { src: '/images/gallery/step-balance.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 발판 위 균형 활동에 참여하는 모습', status: 'final', caption: '몸 상태에 맞춰 발판 위 움직임을 연습합니다.' },
    ],
  },
  {
    index: '02',
    overline: 'PARKINSON · BIG MOVEMENT',
    title: 'LSVT BIG 기반 파킨슨 재활운동',
    description: '큰 움직임을 바탕으로 걷기, 균형, 자세와 일상동작을 어르신의 상태에 맞춰 반복적으로 연습합니다.',
    proof: '재활 전문인력 전원 LSVT BIG 전문가과정 수료',
    topic: '큰 움직임 · 보행 · 일상동작',
    image: media.hero,
    gallery: [
      { ...media.hero, caption: '전문인력과 함께하는 큰 움직임 활동' },
      { src: '/images/gallery/walking-practice.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 보행선을 따라 걷는 모습', status: 'final', caption: '안전하게 보행선을 따라 걷습니다.' },
      { src: '/images/gallery/seated-stretching.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 앉아서 큰 움직임 활동에 참여하는 모습', status: 'final', caption: '안정된 자세에서 몸을 크게 움직입니다.' },
    ],
  },
  {
    index: '03',
    overline: 'SWALLOWING FUNCTION',
    title: '연하 기능 전문 재활운동',
    description: '편안한 식사를 위해 얼굴·입 주변 근육의 움직임을 살피고 구강운동과 스트레칭을 함께합니다.',
    proof: '얼굴·구강 근육 운동 · 자세 지원 · 식사 관찰',
    topic: '연하 · 구강운동 · 스트레칭',
    image: media.swallow,
    gallery: [
      { ...media.swallow, caption: '얼굴과 구강 움직임을 세심하게 살핍니다.' },
      { ...media.mealSupport, caption: '식사 자세와 참여 모습을 함께 확인합니다.' },
      { src: '/images/gallery/meal-guidance.jpg', alt: '강서다앤유재활 데이케어센터에서 직원이 어르신의 식사 상태를 살피는 모습', status: 'final', caption: '식사 상태를 곁에서 세심하게 확인합니다.' },
      { src: '/images/gallery/meal-assistance.jpg', alt: '강서다앤유재활 데이케어센터에서 직원이 어르신의 식사를 돕는 모습', status: 'final', caption: '어르신의 속도에 맞춰 식사를 돕습니다.' },
    ],
  },
  {
    index: '04',
    overline: 'COGNITION & DAILY LIFE',
    title: '작업치료사 맞춤형 인지재활',
    description: '작업치료사가 인지 상태와 생활 경험을 살펴 익숙한 일상과 자신감을 이어가는 활동을 구성합니다.',
    proof: '작업치료사 설계 · 개인별 인지·일상 활동',
    topic: '인지 · 일상생활 · 참여',
    image: media.cognition,
    gallery: [
      { ...media.cognition, caption: '태블릿을 활용한 인지활동' },
      { src: '/images/gallery/group-ball-activity.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 공 활동에 참여하는 모습', status: 'final', caption: '함께 주고받으며 인지와 움직임을 연결합니다.' },
      { src: '/images/gallery/ring-activity.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 링을 활용한 활동에 참여하는 모습', status: 'final', caption: '도구를 활용해 몸과 마음을 함께 움직입니다.' },
    ],
  },
];

export const companyExperience = [
  { title: '방문형 재활운동', description: '성인장애인 맞춤운동과 만성질환자를 위한 찾아가는 재활운동 서비스' },
  { title: '통합돌봄 재활운동', description: '지역사회 통합돌봄사업 특화서비스 재활운동 제공' },
  { title: '자립생활훈련', description: '성인 발달장애인의 지역사회 일상과 자립을 위한 훈련' },
  { title: '기관 단체 프로그램', description: '다양한 기관의 대상과 환경에 맞춘 재활운동 프로그램' },
  { title: '재활운동센터 운영', description: '마포구 기관방문형 다앤유 재활운동센터 운영 경험' },
  { title: '스포츠바우처', description: '장애인스포츠바우처 제공기관으로 이어온 건강활동 지원' },
] as const;

export const specialServices = [
  { title: '다앤유 전용 앱', description: '대상자별 안내와 센터 이용 정보를 다른 이용자와 구분해 보호자에게 전달합니다.' },
  { title: '차량 승·하차 안심 알림', description: '센터 차량 이용 시 승차와 하차 시간을 보호자와 기관 담당자에게 알림으로 전합니다.' },
] as const;

export const dailyMoments: DailyMoment[] = [
  { index: '01', label: 'TOGETHER', title: '반갑게 맞이하는\n아침', description: '익숙한 얼굴과 따뜻한 인사로 하루를 시작합니다.' },
  { index: '02', label: 'MEAL', title: '맛있고 편안한\n식사', description: '식사 모습과 안전을 곁에서 세심하게 살핍니다.' },
  { index: '03', label: 'ACTIVITY', title: '나에게 맞는\n활동과 움직임', description: '몸 상태와 속도에 맞춘 재활운동에 즐겁게 참여합니다.' },
  { index: '04', label: 'EMOTION', title: '마음까지 즐거운\n예체능 활동', description: '음악·미술·공예 활동으로 정서적 안정과 즐거움을 나눕니다.' },
];

export const trustFacts = [
  { index: '01', title: '재활 전문기업의 경험', description: '방문재활부터 통합돌봄까지 이어온 전문성' },
  { index: '02', title: '측정 기반 맞춤 훈련', description: '보행을 주기적으로 살펴 계획하는 기능훈련' },
  { index: '03', title: '전문인력의 협력', description: '작업치료·간호·복지가 함께 살피는 하루' },
] as const;

export const faqs: FaqItem[] = [
  {
    question: '이용 대상은 어떻게 확인하나요?',
    answer: '만 65세 이상으로 노인성 질환 때문에 장기요양이 필요한 분, 또는 만 65세 미만으로 치매·뇌혈관질환·파킨슨병 등 법정 노인성 질병이 있는 분이 이용할 수 있습니다. 잘 모르셔도 괜찮습니다. 전화로 상황을 말씀해 주시면 차근차근 안내해 드립니다.',
  },
  {
    question: '어떤 프로그램에 참여할 수 있나요?',
    answer: '재활운동, 인지·신체 활동, 일상생활과 건강·정서 지원, 급식과 등원·귀가 차량 지원을 함께 제공합니다. 식사와 삼킴을 포함해 부모님께 어떤 도움이 맞을지는 상담하면서 세심하게 살펴드립니다.',
  },
  {
    question: '차량 지원은 어느 지역까지 가능한가요?',
    answer: '센터 차량으로 어르신의 등원과 귀가를 도와드립니다. 강서구 전역과 인접 양천구가 대상이며, 거주지와 이용 일정에 따라 달라질 수 있으니 주소를 말씀해 주시면 가능한 방법을 확인해 드립니다.',
  },
  {
    question: '운영시간과 이용 절차는 어떻게 되나요?',
    answer: '월요일부터 금요일은 오전 8시부터 오후 7시까지, 토요일은 오전 8시부터 오후 5시까지 운영합니다. 처음 문의하셔도 필요한 절차와 준비 사항을 순서대로 안내해 드립니다.',
  },
  {
    question: '상담 전에 무엇을 준비하면 되나요?',
    answer: '장기요양등급, 현재 생활에서 불편한 점, 희망 이용 일정을 알고 계시면 상담에 도움이 됩니다. 정확히 모르셔도 괜찮으니 편하게 연락해 주세요.',
  },
];
