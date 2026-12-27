export const CONTACT_EMAIL = 'tmxbvlem@gmail.com';

export const brand = {
  name: '채수훈 클래스 툴킷',
  tagline: '포토샵부터 AI까지, 수업 복습 도구',
  shortDescription: '수업에서 만든 것을 집에서도 혼자 만들 수 있게',
  description:
    '채수훈 클래스 수강생을 위한 복습 도구. 포토샵, 일러스트, 영상, AI, 웹 실습을 한 단계씩 따라 하고 막힌 곳을 바로 찾아요.',
};

// 위쪽 메뉴. 홈까지 여섯 개를 넘기면 PC 화면에서 이름이 가려진다.
export const primaryNav = [
  { label: '홈', to: '/' },
  { label: '수업 따라 하기', to: '/class' },
  { label: '만져 보기', to: '/practice' },
  { label: '바로 쓰는 도구', to: '/make' },
  { label: '막혔을 때', to: '/fix' },
  { label: 'AI 활용', to: '/claude-chatgpt' },
];

export const videoNav = [
  { label: '영상 제작 기초', to: '/video' },
  { label: 'OBS Studio', to: '/obs' },
  { label: 'AI 숏폼', to: '/shortform' },
  { label: '시네마틱 영상', to: '/cinematic' },
  { label: '숏폼 마케팅', to: '/shortform-marketing' },
  { label: '유튜브 운영', to: '/youtube' },
];

// 더보기 메뉴와 전체 자료 페이지에 함께 쓴다.
export const libraryNav = [
  { title: 'AI와 단축키', items: [
    { label: '클로드·챗GPT 활용법', to: '/claude-chatgpt' },
    { label: 'AI 비서 비교', to: '/ai-agents' },
    { label: 'AI 최신·꿀팁', to: '/ai-now' },
    { label: '프롬프트 만들기', to: '/prompt-maker' },
    { label: '단축키 연습', to: '/keys' },
    { label: '단축키 표', to: '/cheatsheet' },
  ] },
  { title: '분야별 자료', items: [
    { label: 'AI 팁 모음', to: '/ai' },
    { label: '그래픽디자인', to: '/graphic' },
    { label: '영상 제작', to: '/video' },
    { label: '바이브코딩', to: '/vibe-coding' },
    { label: '웹 만들기 과제', to: '/projects' },
  ] },
  { title: '골라 쓰는 자료', items: [
    { label: '쉬운 말 사전', to: '/words' },
    { label: '도구 모음', to: '/tools' },
    { label: '프롬프트 모음', to: '/prompts' },
    { label: '작업 레시피', to: '/recipes' },
    { label: '자료실', to: '/resources' },
    { label: '추천 사이트', to: '/sites' },
    { label: '디자인 소스', to: '/sources' },
    { label: '포트폴리오', to: '/portfolio' },
  ] },
  { title: '내 공간', items: [
    { label: '내 학습함', to: '/favorites' },
    { label: '전체 자료', to: '/library' },
    { label: '채수훈 소개', to: '/about' },
    { label: '문의하기', to: '/contact' },
  ] },
];

export const learningFields = [
  {
    id: 'ai',
    title: 'AI 활용',
    to: '/ai',
    icon: 'Sparkles',
    accent: 'blue',
    description: 'ChatGPT, Gemini, Gemini Notebook, Flow를 작업 순서에 맞게 활용합니다.',
    programs: ['ChatGPT', 'Gemini', 'Gemini Notebook', 'Flow', 'Perplexity'],
    topics: ['프롬프트 설계', '자료 요약', '이미지/영상 소스', '발표 자료', '수업 복습'],
  },
  {
    id: 'graphic',
    title: '그래픽디자인',
    to: '/graphic',
    icon: 'PenTool',
    accent: 'mint',
    description: 'Photoshop, Illustrator, InDesign 핵심 기능을 결과물 중심으로 복습합니다.',
    programs: ['Photoshop', 'Illustrator', 'InDesign', 'Canva'],
    topics: ['레이어와 마스크', '벡터 제작', '편집 디자인', 'GTQ 실수 포인트', '포트폴리오 정리'],
  },
  {
    id: 'video',
    title: '영상 제작',
    to: '/video',
    icon: 'Clapperboard',
    accent: 'violet',
    description: 'Vrew, Premiere Pro, After Effects, CapCut을 연결해 숏폼과 강의 영상을 만듭니다.',
    programs: ['OBS Studio', 'Vrew', 'Premiere Pro', 'After Effects', 'Flow', 'YouTube Studio'],
    topics: ['화면 녹화', 'AI 숏폼', '시네마틱 영상', '자동 자막', '업로드와 성과 분석'],
  },
  {
    id: 'vibe',
    title: '바이브코딩',
    to: '/vibe-coding',
    icon: 'Code2',
    accent: 'blue',
    description: 'AI Studio에서 만든 웹앱을 GitHub, Vercel, Codex로 수정하고 배포합니다.',
    programs: ['Google AI Studio', 'GitHub', 'Vercel', 'Codex', 'Figma'],
    topics: ['화면 기획', '저장소 관리', '배포', '반응형 점검', '환경변수 관리'],
  },
];

export const popularToolIds = [
  'obs-studio',
  'chatgpt',
  'gemini',
  'notebooklm',
  'flow',
  'vrew',
  'premiere-pro',
  'google-ai-studio',
  'github',
  'vercel',
  'codex',
  'suno',
];

export const recommendedPaths = [
  {
    title: 'AI 콘텐츠 제작 시작하기',
    description: '브리프 작성부터 카드뉴스·블로그 원고까지 AI를 안전하게 쓰는 기본 흐름입니다.',
    to: '/ai?category=AI 글쓰기',
    steps: ['작업 브리프', '프롬프트 작성', '결과 검토', '디자인 적용'],
  },
  {
    title: 'AI 이미지에서 숏폼 영상까지',
    description: 'ChatGPT 대본, Flow 이미지, Vrew/CapCut 자막, Premiere 편집으로 이어집니다.',
    to: '/recipes/flow-premiere-shortform',
    steps: ['대본', '장면 분리', '이미지 소스', '편집', '업로드'],
  },
  {
    title: 'Photoshop과 Illustrator 핵심 복습',
    description: '레이어, 마스크, 펜 도구, 패스파인더처럼 수업에서 자주 막히는 기능을 복습합니다.',
    to: '/graphic',
    steps: ['기초 도구', '마스크', '벡터', '저장 형식'],
  },
  {
    title: 'Premiere와 Vrew로 영상 완성하기',
    description: '자동 자막과 문장 기반 컷 편집을 활용해 강의 영상과 쇼츠를 빠르게 정리합니다.',
    to: '/video?search=Vrew',
    steps: ['불러오기', '자동 자막', '컷 정리', '자막 디자인', 'MP4'],
  },
  {
    title: 'AI Studio에서 Vercel 배포까지',
    description: '비개발자도 따라갈 수 있게 아이디어, 저장소, 배포, 수정 요청 흐름을 나눕니다.',
    to: '/vibe-coding',
    steps: ['기획', '초안 제작', 'GitHub', 'Vercel', 'Codex 수정'],
  },
  {
    title: '포트폴리오와 취업 준비',
    description: '작업 결과물뿐 아니라 과정, AI 활용 이력, 면접 답변까지 정리합니다.',
    to: '/portfolio',
    steps: ['대표작 선택', '설명글', 'PDF/웹 구성', '면접 답변'],
  },
];

export const contactTypes = [
  'AI 교육',
  '디자인 교육',
  '영상 제작 교육',
  '바이브코딩 교육',
  '기관·학교 출강',
  '교육과정 기획',
  '콘텐츠 제작',
  '디자인 프로젝트',
  '기타 문의',
];

export const reviewLabel = '최근 검토 2026.12';
