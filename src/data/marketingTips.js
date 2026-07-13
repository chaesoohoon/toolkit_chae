import { createVideoTip } from './videoTipFactory.js';

const marketing = (values) =>
  createVideoTip({
    program: '숏폼 마케팅',
    category: '숏폼 마케팅',
    toolsNeeded: ['YouTube Studio', 'Instagram', '분석 기록표'],
    relatedRecipes: ['project-shortform-series'],
    ...values,
  });

export const marketingPlanningTips = [
  marketing({
    id: 'marketing-target-customer',
    title: '숏폼 타깃 고객 정하기',
    summary: '나이보다 직업, 관심사, 문제, 원하는 결과와 실제 검색 표현을 중심으로 한 사람처럼 구체화합니다.',
    steps: ['도달하려는 직업 또는 상황을 정합니다.', '반복해서 겪는 문제를 적습니다.', '원하는 결과와 망설이는 이유를 적습니다.', '실제로 검색하거나 말할 표현을 모읍니다.'],
    problems: ['모든 사람을 대상으로 정함', '연령만 정하고 문제와 행동을 적지 않음'],
    solutions: ['첫 시리즈가 해결할 한 집단을 고릅니다.', '검색 문장과 질문을 콘텐츠 제목으로 바꿉니다.'],
    hotTip: '조회 수와 실제 문의는 다를 수 있습니다. 누구에게 보여줄지가 먼저 분명해야 합니다.',
    tags: ['타깃 고객', '고객 문제', '검색 키워드'],
    relatedPrompts: ['shortform-idea', 'shortform-performance-analysis'],
    featured: true,
  }),
  marketing({
    id: 'marketing-content-pillars',
    title: '반복 가능한 콘텐츠 기둥 만들기',
    summary: '교육 정보, 실수 방지, 작업 과정, 결과물, 후기와 강사 노하우 중 3~5개 주제를 반복 구조로 만듭니다.',
    steps: ['전문 분야와 고객 질문을 모읍니다.', '반복 가능한 주제 3~5개를 고릅니다.', '각 주제에 영상 형식 두 가지를 연결합니다.', '한 달 동안 만들 수 있는지 확인합니다.'],
    problems: ['매번 완전히 다른 주제를 선택함', '유행 영상만 따라 해 채널 정체성이 없음'],
    solutions: ['고정 주제 안에서 후킹과 사례만 바꿉니다.', '한 번의 바이럴보다 꾸준히 만들 수 있는 구조를 우선합니다.'],
    hotTip: '콘텐츠 기둥은 아이디어를 제한하는 규칙이 아니라 다음 영상을 빨리 정하는 기준입니다.',
    tags: ['콘텐츠 기둥', '시리즈', '교육 콘텐츠'],
    relatedPrompts: ['shortform-idea'],
    featured: true,
  }),
  marketing({
    id: 'marketing-hook-library',
    title: '질문·문제·결과·비교·금지형 후킹',
    summary: '내용과 일치하는 후킹을 선택하고 과도한 공포, 거짓 정보와 확인되지 않은 수익 보장을 피합니다.',
    steps: ['영상의 핵심 결과를 적습니다.', '질문·문제·결과·비교·금지형으로 각각 바꿉니다.', '첫 화면에서 증명 가능한 문구를 고릅니다.', '과장과 모호한 수익 표현을 삭제합니다.'],
    problems: ['영상 내용보다 자극적인 문구를 사용함', '첫 화면과 후킹 문구가 다른 내용을 말함'],
    solutions: ['영상 안에서 바로 확인할 수 있는 약속만 남깁니다.', '첫 장면에 후킹의 증거 또는 상황을 배치합니다.'],
    hotTip: '후킹은 관심을 빌리는 문장이 아니라 다음 장면을 볼 이유를 약속하는 문장입니다.',
    tags: ['후킹', '첫 3초', '질문형', '비교형'],
    relatedPrompts: ['shortform-hook'],
    popular: true,
  }),
];

const formulaItems = [
  ['problem', '문제 해결 공식', '문제 → 원인 → 해결 → 행동', '시청자의 문제를 보여주고 원인을 이해시킨 뒤 바로 실행할 해결과 한 가지 행동을 제시합니다.'],
  ['before-after', '전후 비교 공식', 'Before → 수정 과정 → After → 핵심 차이', '같은 조건의 전후 화면과 핵심 수정 과정을 연결해 변화의 근거를 보여줍니다.'],
  ['list', '리스트 공식', '후킹 → 3가지 정보 → 요약', '저장할 가치가 있는 정보를 세 가지 이내로 정리하고 마지막에 다시 묶습니다.'],
  ['mistake', '실수 방지 공식', '흔한 실수 → 왜 문제인지 → 올바른 방법', '초보자가 자주 하는 실수를 비난하지 않고 이유와 수정 방법을 보여줍니다.'],
  ['story', '스토리 공식', '상황 → 갈등 → 전환 → 결과', '인물이 처한 상황과 선택을 중심으로 짧은 변화와 결과를 만듭니다.'],
  ['product', '제품 홍보 공식', '고객 문제 → 제품 사용 → 결과 → 구매 또는 문의', '기능 나열보다 고객 문제와 실제 사용 장면, 확인 가능한 결과를 연결합니다.'],
  ['class', '강의 홍보 공식', '학습자 고민 → 수업 내용 → 결과물 → 일정 → 신청', '수강생이 무엇을 만들고 혼자 다시 할 수 있는지 보여준 뒤 문의로 연결합니다.'],
];

export const marketingFormulaTips = formulaItems.map(([slug, title, formula, summary]) =>
  marketing({
    id: `marketing-formula-${slug}`,
    title,
    result: formula,
    summary,
    steps: formula.split(' → ').map((step) => `${step}에 들어갈 화면과 한 문장을 정합니다.`),
    problems: ['공식의 모든 구간을 같은 길이로 만듦', '행동 유도가 영상 내용과 연결되지 않음'],
    solutions: ['후킹과 해결 장면에 시간을 우선 배분합니다.', '영상에서 제공한 가치와 이어지는 행동 하나만 요청합니다.'],
    hotTip: `기본 구조는 ${formula}이지만 영상 목적에 따라 불필요한 단계를 줄여도 됩니다.`,
    tags: ['숏폼 공식', title, '마케팅'],
    relatedPrompts: slug === 'class' ? ['class-promo-shortform'] : slug === 'product' ? ['product-promo-shortform'] : ['shortform-script-30-v2'],
  }),
);

export const marketingActionTips = [
  marketing({
    id: 'marketing-single-cta',
    title: '영상 목적에 맞는 행동 유도 한 가지',
    summary: '저장, 공유, 다음 편, 댓글, 프로필 링크, 수업 문의, 무료 자료와 포트폴리오 중 한 가지를 우선합니다.',
    steps: ['영상의 사업 또는 학습 목적을 정합니다.', '시청자가 바로 할 수 있는 행동을 고릅니다.', '영상 마지막과 설명글에 같은 행동을 표시합니다.', '클릭 또는 문의 결과를 기록합니다.'],
    problems: ['한 영상에서 저장·댓글·공유·문의까지 모두 요구함', '영상 내용과 관계없는 링크를 요청함'],
    solutions: ['핵심 행동 한 가지만 남깁니다.', '콘텐츠에서 자연스럽게 이어지는 다음 단계를 제시합니다.'],
    hotTip: '한 영상에는 하나의 핵심 행동 유도를 우선하세요.',
    tags: ['CTA', '문의 전환', '프로필 방문'],
    relatedPrompts: ['shortform-comment-cta', 'class-promo-shortform'],
    featured: true,
  }),
  marketing({
    id: 'marketing-upload-checklist',
    title: '숏폼 업로드 전 최종 체크리스트',
    summary: '콘텐츠, 화면, 오디오, 저작권과 업로드 정보를 모바일 환경에서 최종 확인합니다.',
    steps: ['첫 3초와 한 가지 메시지를 확인합니다.', '1080×1920과 자막 안전 영역을 확인합니다.', '목소리·음악·갑작스러운 큰 소리를 확인합니다.', '권리와 업로드 문구를 확인합니다.'],
    problems: ['편집 화면에서만 확인하고 모바일 미리보기를 생략함', '음악과 AI 생성물 이용 조건을 확인하지 않음'],
    solutions: ['업로드 전 실제 휴대폰에서 전체 재생합니다.', '소스별 출처와 상업적 사용 조건을 기록합니다.'],
    hotTip: '제목, 설명, 썸네일, 해시태그, 공개 설정, 링크와 오탈자까지 업로드 작업의 일부입니다.',
    tags: ['업로드 체크리스트', '1080x1920', '저작권', '모바일'],
    checklist: [
      '첫 3초 안에 핵심이 보인다.',
      '영상에서 전달하는 내용이 하나다.',
      '자막이 플랫폼 버튼·얼굴·제품과 겹치지 않는다.',
      '목소리가 음악보다 잘 들리고 소리가 찢어지지 않는다.',
      '음악·이미지·영상·AI 생성물의 이용 조건을 확인했다.',
      '제목·설명·썸네일·해시태그·공개 설정·링크를 확인했다.',
      '모바일 미리보기에서 전체 영상을 재생했다.',
    ],
    relatedPrompts: ['shortform-upload-title', 'shortform-description', 'shortform-hashtags'],
    popular: true,
  }),
  marketing({
    id: 'marketing-metrics-basics',
    title: '조회 수부터 문의 전환까지 지표 이해하기',
    summary: '조회 수, 평균 시청 시간·비율, 완주율, 반복 시청, 반응, 구독, 프로필 방문, 링크 클릭과 문의 전환을 구분합니다.',
    steps: ['도달 지표로 조회 수를 봅니다.', '시청 품질로 평균 시청 시간·비율과 완주율을 봅니다.', '가치 신호로 저장·공유·댓글을 봅니다.', '사업 결과로 프로필·링크·문의 전환을 봅니다.'],
    problems: ['조회 수 하나로 성공을 판단함', '영상 목적과 관계없는 지표를 비교함'],
    solutions: ['업로드 전에 핵심 지표 한두 개를 정합니다.', '같은 콘텐츠 기둥과 형식끼리 비교합니다.'],
    hotTip: '조회 수가 높아도 문의가 없을 수 있고, 조회 수가 작아도 정확한 타깃의 문의가 생길 수 있습니다.',
    tags: ['조회 수', '완주율', '반복 시청', '저장', '문의 전환'],
    relatedPrompts: ['shortform-performance-analysis'],
    featured: true,
  }),
  marketing({
    id: 'marketing-interpret-results',
    title: '숏폼 성과를 원인별로 해석하기',
    summary: '낮은 조회, 초반 이탈, 높은 조회와 낮은 문의, 저장과 공유 증가를 다음 제작 결정으로 바꿉니다.',
    steps: ['조회가 낮으면 주제·첫 화면·제목 일치를 확인합니다.', '초반 이탈이 많으면 인트로와 결론 시점을 줄입니다.', '문의가 없으면 타깃·신뢰·CTA 연결을 확인합니다.', '저장과 공유가 높은 영상의 구조를 다음 편에 재사용합니다.'],
    problems: ['한 편의 결과만 보고 전체 방향을 바꿈', '데이터 없이 해시태그만 반복 수정함'],
    solutions: ['같은 시리즈 3~5편의 패턴을 비교합니다.', '한 번에 주제·후킹·길이 중 한 요소만 바꿉니다.'],
    hotTip: '성과 분석의 목적은 잘잘못을 판단하는 것이 아니라 다음 영상에서 바꿀 한 가지를 정하는 것입니다.',
    tags: ['성과 분석', '초반 이탈', '저장', '공유'],
    relatedPrompts: ['shortform-performance-analysis'],
    popular: true,
  }),
  marketing({
    id: 'marketing-series-plan',
    title: '5편 단위 숏폼 시리즈 기획',
    summary: 'AI 도구 30초 정리, 디자인 초보 실수, Premiere 복습, AI 숏폼 제작기, 가상 영화 티저 제작기처럼 반복 가능한 시리즈를 만듭니다.',
    steps: ['한 콘텐츠 기둥을 고릅니다.', '정보형·실수 방지형·과정형·결과형·문의형으로 5편을 나눕니다.', '공통 제목·표지·CTA 규칙을 정합니다.', '업로드 후 같은 지표로 비교합니다.'],
    problems: ['첫 편 반응만 보고 시리즈를 중단함', '각 편이 서로 같은 내용만 반복함'],
    solutions: ['최소 3~5편을 같은 기준으로 테스트합니다.', '각 편의 질문과 결과물을 다르게 정합니다.'],
    hotTip: '시리즈는 형식을 반복하고 내용의 질문을 바꾸면 제작 속도와 채널 기억도를 함께 높일 수 있습니다.',
    tags: ['콘텐츠 시리즈', '5편', '운영'],
    relatedPrompts: ['shortform-idea', 'shortform-performance-analysis'],
    featured: true,
  }),
];

export const marketingTips = [
  ...marketingPlanningTips,
  ...marketingFormulaTips,
  ...marketingActionTips,
];
