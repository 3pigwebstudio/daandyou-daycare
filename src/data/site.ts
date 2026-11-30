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
    '재활 전문기업 다앤유가 운영하는 서울 강서구의 강서다앤유재활 데이케어센터입니다. 데이터 기반 보행 훈련 및 낙상 예방, LSVT BIG 기반 파킨슨 재활운동, StimPlus(스팀플러스)를 활용한 삼키기능 강화, 작업치료사가 제공하는 맞춤형 인지재활을 제공합니다.',
  logoUrl: 'https://cdn.imweb.me/thumbnail/20251118/380d41f33f811.png',
  websiteUrl: 'https://daandyou.com/',
  publicUrl: 'https://dnucare.co.kr/',
  phone: '02-3665-6660',
  secondaryPhone: '010-6614-3660',
  address: '서울특별시 강서구 공항대로 329, 7층',
  postalCode: '07591',
  hours: '월–금 08:00–19:00 / 토 08:00–17:00',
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
    role: '사무국장 / 사회복지사',
    expertise: '서강대학교 경영학 전공, HR자산운용 경영관리 총괄 경력',
  },
  {
    field: 'REHABILITATION',
    name: '원예은',
    role: '재활간호팀장 / 작업치료사',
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
    overline: '걷는 즐거움',
    title: '데이터 기반 보행 훈련 및 낙상 예방',
    description: '이센케어 보행측정기로 무릎 움직임과 보행 패턴을 주기적으로 살펴 개인별 보행·균형 활동을 계획합니다.',
    proof: '보행 분석, 주기적 측정, 개인별 기능훈련',
    topic: '보행, 균형, 낙상 예방',
    image: media.movement,
    gallery: [
      { ...media.movement, caption: '다리를 높이 들어 장애물을 넘는 보행훈련' },
      { src: '/images/gallery/walking-practice.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 보행선을 따라 걷는 모습', status: 'final', caption: '안전하게 보행선을 따라 걷습니다.' },
      { src: '/images/gallery/step-balance.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 발판 위 균형 활동에 참여하는 모습', status: 'final', caption: '몸 상태에 맞춰 발판 위 움직임을 연습합니다.' },
    ],
  },
  {
    index: '02',
    overline: '움직이는 자신감',
    title: 'LSVT BIG 기반 파킨슨 재활운동',
    description: '큰 움직임 원리를 적용해 걷기, 균형, 자세와 일상동작을 반복해서 연습합니다.',
    proof: '재활 전문인력 전원 LSVT BIG 국제자격 보유',
    topic: '큰 움직임, 보행, 일상동작',
    image: media.hero,
    gallery: [
      { ...media.hero, caption: '전문인력이 진행하는 큰 움직임 활동' },
      { src: '/images/gallery/walking-practice.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신이 보행선을 따라 걷는 모습', status: 'final', caption: '안전하게 보행선을 따라 걷습니다.' },
      { src: '/images/gallery/seated-stretching.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 앉아서 큰 움직임 활동에 참여하는 모습', status: 'final', caption: '안정된 자세에서 몸을 크게 움직입니다.' },
    ],
  },
  {
    index: '03',
    overline: '건강한 식사',
    title: '삼키기능 강화를 위한 전문 재활운동',
    description: '편안한 식사를 위해 얼굴·입 주변 근육의 움직임을 살피고, StimPlus(스팀플러스)를 활용한 전기자극과 구강운동, 스트레칭을 함께 진행합니다.',
    proof: 'StimPlus 전기자극, 구강운동, 스트레칭',
    topic: '삼키기능, 구강운동, 식사 지원',
    image: media.swallow,
    gallery: [
      { ...media.swallow, caption: '얼굴과 구강 움직임을 확인합니다.' },
      { ...media.mealSupport, caption: '식사 자세와 참여 모습을 확인합니다.' },
      { src: '/images/gallery/meal-guidance.jpg', alt: '강서다앤유재활 데이케어센터에서 직원이 어르신의 식사 상태를 살피는 모습', status: 'final', caption: '식사 중 자세와 반응을 확인합니다.' },
      { src: '/images/gallery/meal-assistance.jpg', alt: '강서다앤유재활 데이케어센터에서 직원이 어르신의 식사를 돕는 모습', status: 'final', caption: '어르신의 속도에 맞춰 식사를 돕습니다.' },
    ],
  },
  {
    index: '04',
    overline: '생각하는 힘',
    title: '작업치료사가 제공하는 맞춤형 인지재활',
    description: '작업치료사가 개인별 인지 특성을 고려하여 뇌 기능 활성화와 일상생활을 연계한 활동을 구성하고, 익숙한 일상과 자신감이 이어질 수 있는 활동 참여를 지원합니다.',
    proof: '작업치료사 설계, 개인별 인지 특성, 일상생활 연계',
    topic: '인지, 일상생활, 참여',
    image: media.cognition,
    gallery: [
      { ...media.cognition, caption: '태블릿을 활용한 인지활동' },
      { src: '/images/gallery/group-ball-activity.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 공 활동에 참여하는 모습', status: 'final', caption: '공을 주고받으며 순서 기억과 몸의 움직임을 연습합니다.' },
      { src: '/images/gallery/ring-activity.jpg', alt: '강서다앤유재활 데이케어센터에서 어르신들이 링을 활용한 활동에 참여하는 모습', status: 'final', caption: '링의 색과 위치를 확인하며 팔 움직임을 연습합니다.' },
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
  { index: '01', label: '아침', title: '반갑게 맞이하는\n아침', description: '도착하면 건강 상태와 그날의 컨디션을 확인합니다.' },
  { index: '02', label: '식사', title: '맛있고 편안한\n식사', description: '영양을 골고루 갖춘 균형 잡힌 식사를 제공하고, 편안하고 안전한 식사 시간을 지원합니다.' },
  { index: '03', label: '활동', title: '나에게 맞는\n활동과 움직임', description: '개인별 신체 기능과 활동 수준에 맞춘 재활운동에 즐겁게 참여합니다.' },
  { index: '04', label: '정서', title: '마음까지 즐거운\n예체능 활동', description: '음악, 미술, 공예 활동으로 즐거운 시간을 보냅니다.' },
];

export const trustFacts = [
  { index: '01', title: '재활 현장 경험', description: '방문재활과 통합돌봄 현장에서 쌓은 경험' },
  { index: '02', title: '측정 기반 보행훈련', description: '보행 상태를 주기적으로 분석해 계획하는 낙상 예방 훈련' },
  { index: '03', title: '국제자격과 작업치료', description: 'LSVT BIG 국제자격과 작업치료 전문성을 갖춘 재활 인력' },
] as const;

export const faqs: FaqItem[] = [
  {
    question: '이용 대상은 어떻게 확인하나요?',
    answer: '만 65세 이상으로 장기요양이 필요한 분이 이용할 수 있습니다. 만 65세 미만은 치매·뇌혈관질환·파킨슨병 등 법정 노인성 질병이 있는 경우 대상이 될 수 있습니다. 전화 상담 시 연령, 질환, 장기요양등급을 확인합니다.',
  },
  {
    question: '어떤 프로그램에 참여할 수 있나요?',
    answer: '데이터 기반 보행 훈련 및 낙상 예방, LSVT BIG 기반 파킨슨 재활운동, StimPlus(스팀플러스)를 활용한 삼키기능 강화, 작업치료사가 제공하는 맞춤형 인지재활을 제공합니다. 상담 시 부모님의 몸 상태와 생활 습관을 확인해 필요한 활동을 안내합니다.',
  },
  {
    question: '차량 지원은 어느 지역까지 가능한가요?',
    answer: '강서구 전역과 인접 양천구에서 등원·귀가 차량을 운행합니다. 실제 이용 가능 여부는 거주지 주소와 이용 일정으로 확인합니다.',
  },
  {
    question: '운영시간과 이용 절차는 어떻게 되나요?',
    answer: '월요일부터 금요일은 오전 8시부터 오후 7시까지, 토요일은 오전 8시부터 오후 5시까지 운영합니다. 전화 상담 후 이용 대상 확인, 방문 상담, 일정 협의 순으로 진행합니다.',
  },
  {
    question: '상담 전에 무엇을 준비하면 되나요?',
    answer: '장기요양등급, 현재 질환과 복용약, 생활에서 불편한 점, 희망 이용 일정을 확인해 주세요. 모르는 항목은 상담 중 확인할 수 있습니다.',
  },
];
