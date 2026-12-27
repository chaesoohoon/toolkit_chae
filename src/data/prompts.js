import { promptAdditions } from './promptAdditions.js';
import { videoPromptAdditions } from './videoPromptAdditions.js';

// Prompt data schema:
// prompt is copied by the "프롬프트 복사" button. Keep placeholders visible for students to fill in.
export const promptCategories = [
  '전체',
  '블로그',
  '카드뉴스',
  '상세페이지',
  '이미지 생성',
  'Flow 캐릭터',
  'Flow 배경',
  '걷는 캐릭터',
  '영상 대본',
  '쇼츠 후킹',
  '발표자료',
  '포트폴리오',
  '자기소개서',
  '면접 준비',
  '수업 요약',
  'Vrew',
  'Gemini Notebook',
  '바이브코딩',
  '유튜브',
  'OBS 강의 기획',
  'AI 숏폼 아이디어',
  '숏폼 후킹 문구',
  '15초 대본',
  '30초 대본',
  '60초 대본',
  '컷별 스토리보드',
  'AI 이미지 장면 프롬프트',
  'AI 영상 움직임 프롬프트',
  '시네마틱 장면',
  '가상 영화 기획',
  '영화 제목',
  '영화 로그라인',
  '영화 티저 대본',
  '캐릭터 시트',
  '영화 타이틀',
  'Suno 영화 음악',
  '숏폼 제목',
  '숏폼 설명글',
  '숏폼 해시태그',
  '댓글 유도',
  '강의 홍보',
  '제품 홍보',
  '성과 분석',
  '카카오톡 공유 요약',
];

export const prompts = [
  {
    id: 'blog-writing',
    title: '블로그 글 작성 프롬프트',
    icon: '📝',
    category: '블로그',
    tool: 'ChatGPT / Gemini',
    purpose: '검색 의도에 맞는 블로그 글 초안 만들기',
    description: '키워드, 독자 고민, 글 톤을 넣으면 목차부터 본문까지 한 번에 잡아줍니다.',
    prompt: `아래 조건으로 블로그 글 초안을 작성해줘.

주제:
핵심 키워드:
독자:
글의 목적:
톤:
분량:

구성:
1. 클릭하고 싶은 제목 5개
2. 첫 문단 후킹
3. H2/H3 목차
4. 본문 초안
5. 마지막 요약과 행동 유도

주의:
너무 광고처럼 쓰지 말고, 독자가 바로 적용할 수 있는 실전 팁 중심으로 작성해줘.`,
    tags: ['블로그', '글쓰기', 'SEO'],
  },
  {
    id: 'card-news-copy',
    title: '카드뉴스 원고 프롬프트',
    icon: '🃏',
    category: '카드뉴스',
    tool: 'ChatGPT',
    purpose: 'SNS 카드뉴스 6~8장 원고 구성',
    description: '한 장에 한 메시지만 남기도록 카드별 제목과 본문을 나눕니다.',
    prompt: `아래 주제로 카드뉴스 원고를 만들어줘.

주제:
대상 독자:
카드 수:
원하는 톤:
마지막 행동 유도:

출력 형식:
카드 1: 강한 후킹 제목 / 짧은 본문 / 이미지 아이디어
카드 2~7: 핵심 메시지 / 짧은 본문 / 이미지 아이디어
마지막 카드: 요약 / 저장 또는 문의 유도

조건:
한 카드에는 한 메시지만 넣어줘.
모바일에서 읽기 쉽게 문장을 짧게 써줘.`,
    tags: ['카드뉴스', 'SNS', '원고'],
  },
  {
    id: 'detail-page-copy',
    title: '상세페이지 구성 프롬프트',
    icon: '🛍️',
    category: '상세페이지',
    tool: 'ChatGPT',
    purpose: '상품 상세페이지 흐름 만들기',
    description: '상품 장점만 나열하지 않고 구매 흐름에 맞춰 섹션을 구성합니다.',
    prompt: `아래 상품 정보로 상세페이지 구성을 만들어줘.

상품명:
타깃 고객:
고객의 고민:
핵심 장점:
가격대:
구매 전 걱정:
꼭 보여줘야 할 이미지:

구성:
1. 첫 화면 후킹 문구
2. 고객 문제 제기
3. 해결 방식
4. 핵심 장점 3가지
5. 사용 장면
6. 구매 전 확인사항
7. FAQ
8. 마지막 구매 유도 문구

조건:
모바일 상세페이지 기준으로 짧고 강하게 써줘.`,
    tags: ['상세페이지', '기획', '카피'],
  },
  {
    id: 'image-generation',
    title: 'AI 이미지 생성 프롬프트',
    icon: '🖼️',
    category: '이미지 생성',
    tool: 'Flow / Firefly / Designer',
    purpose: '포스터, 썸네일, 배경 이미지 생성',
    description: '이미지 목적, 구도, 스타일, 비율을 같이 정리해 실패 확률을 줄입니다.',
    prompt: `아래 조건으로 디자인 작업에 사용할 이미지를 만들어줘.

이미지 목적:
사용될 결과물:
주요 피사체:
배경:
구도:
색감:
스타일:
비율:
피해야 할 요소:

조건:
텍스트는 이미지 안에 넣지 말아줘.
나중에 Photoshop에서 보정하기 쉽게 주요 피사체가 분명하게 보이게 해줘.`,
    tags: ['이미지', 'AI생성', '포스터'],
  },
  {
    id: 'flow-character',
    title: 'Flow 캐릭터 이미지 프롬프트',
    icon: '🧑',
    category: 'Flow',
    tool: 'Flow',
    purpose: '숏폼 애니메이션용 캐릭터 만들기',
    description: '전신, 단순 배경, 같은 캐릭터 유지 조건을 포함한 수업 핵심 프롬프트입니다.',
    prompt: `숏폼 애니메이션에 사용할 캐릭터 이미지를 만들어줘.

조건:
캐릭터는 전신이 보이게 만들어줘.
배경과 분리하기 쉬운 단순한 구도로 만들어줘.
의상, 얼굴, 헤어스타일, 색상이 명확하게 보이게 해줘.
2D 애니메이션 스타일로 만들어줘.
캐릭터가 화면 밖으로 잘리지 않게 해줘.

캐릭터 정보:
성별:
나이대:
성격:
의상:
표정:
분위기:
사용할 영상 주제:

추가 조건:
나중에 같은 캐릭터로 다른 포즈를 만들 수 있도록
얼굴, 옷, 색상, 스타일이 명확하게 유지되게 만들어줘.`,
    tags: ['Flow', '캐릭터', '숏폼'],
    featured: true,
  },
  {
    id: 'flow-background',
    title: 'Flow 배경 이미지 프롬프트',
    icon: '🏙️',
    category: 'Flow',
    tool: 'Flow',
    purpose: 'Premiere 편집용 세로형 배경 만들기',
    description: '캐릭터와 자막이 들어갈 여백을 고려한 배경 이미지 프롬프트입니다.',
    prompt: `숏폼 애니메이션에 사용할 배경 이미지를 만들어줘.

영상 주제:
장소:
시간대:
분위기:
색감:
스타일:

조건:
세로형 숏폼 영상에 어울리는 구도로 만들어줘.
캐릭터가 중앙에 들어갈 수 있도록 너무 복잡하지 않게 해줘.
자막이 들어갈 공간을 남겨줘.
Premiere에서 배경을 좌우로 움직일 수 있도록 약간 넓은 공간감이 느껴지게 해줘.
이미지 안에 글자는 넣지 말아줘.`,
    tags: ['Flow', '배경', '영상소스'],
  },
  {
    id: 'character-sheet',
    title: '캐릭터 시트 프롬프트',
    icon: '🧬',
    category: '캐릭터 생성',
    tool: 'Flow / ChatGPT',
    purpose: '같은 캐릭터를 유지하기 위한 기준 설명 만들기',
    description: '얼굴, 의상, 색상, 성격을 고정해 다음 이미지 생성에 재사용합니다.',
    prompt: `아래 캐릭터를 여러 장면에서 같은 인물처럼 유지할 수 있도록 캐릭터 시트를 정리해줘.

캐릭터 설명:
성별:
나이대:
직업 또는 역할:
성격:
헤어스타일:
얼굴 특징:
의상:
주요 색상:
표정:
영상 주제:

출력:
1. 짧은 캐릭터 소개
2. 이미지 생성용 고정 특징 문장
3. 바뀌면 안 되는 요소
4. 장면마다 바꿔도 되는 요소`,
    tags: ['캐릭터', '일관성', 'Flow'],
  },
  {
    id: 'walking-character',
    title: '걷는 캐릭터 이미지 프롬프트',
    icon: '🚶',
    category: 'Flow',
    tool: 'Flow',
    purpose: 'Premiere 스톱모션용 걷기 4컷 만들기',
    description: '팔과 다리 방향이 보이도록 걷는 동작을 컷별로 요청합니다.',
    prompt: `같은 캐릭터의 걷는 동작 이미지 4컷을 만들어줘.

조건:
캐릭터의 얼굴, 헤어스타일, 의상, 색상은 모든 컷에서 동일하게 유지해줘.
전신이 보이게 만들어줘.
배경은 단순하게 만들어줘.
팔다리 방향이 명확하게 보이게 해줘.
Premiere에서 스톱모션처럼 사용할 수 있게 각 자세가 구분되어야 해.

컷 구성:
1컷: 오른팔 앞으로, 왼발 앞으로
2컷: 왼팔 앞으로, 오른발 앞으로
3컷: 오른팔 앞으로, 왼발 앞으로
4컷: 왼팔 앞으로, 오른발 앞으로

주의:
모든 컷의 캐릭터 크기와 위치가 최대한 비슷해야 해.
캐릭터가 서로 다른 인물처럼 보이면 안 돼.`,
    tags: ['Flow', '걷기', 'Premiere'],
    featured: true,
  },
  {
    id: 'shortform-script',
    title: '숏폼 대본 프롬프트',
    icon: '🎬',
    category: '영상 대본',
    tool: 'ChatGPT',
    purpose: '30초 숏폼 대본과 컷 분할 만들기',
    description: 'Flow와 Premiere 작업으로 이어지도록 컷별 화면 설명까지 뽑습니다.',
    prompt: `아래 주제로 30초 숏폼 대본을 만들어줘.

주제:
타깃:
톤:
핵심 메시지:
사용할 캐릭터:

구성:
1. 처음 3초 후킹
2. 컷별 대본
3. 컷별 화면 설명
4. Flow에서 만들 이미지 소스
5. Premiere 편집 포인트
6. 자막 문구

조건:
총 6~8컷으로 나눠줘.
영상은 1080×1920 세로형 기준으로 생각해줘.`,
    tags: ['숏폼', '대본', '컷분할'],
  },
  {
    id: 'presentation-outline',
    title: '발표자료 구성 프롬프트',
    icon: '📊',
    category: '발표자료',
    tool: 'ChatGPT / Gamma',
    purpose: '발표자료 목차와 슬라이드 메시지 만들기',
    description: '슬라이드마다 한 메시지만 남기도록 발표 구조를 잡습니다.',
    prompt: `아래 주제로 발표자료 구성을 만들어줘.

발표 주제:
발표 대상:
발표 시간:
핵심 메시지:
필수 포함 내용:

출력:
1. 발표 제목 후보 5개
2. 전체 목차
3. 슬라이드별 제목
4. 슬라이드별 핵심 문장
5. 넣으면 좋은 이미지 또는 도표
6. 발표자가 말할 요약 멘트

조건:
한 슬라이드에는 하나의 메시지만 담아줘.`,
    tags: ['발표자료', '슬라이드', 'Gamma'],
  },
  {
    id: 'portfolio-description',
    title: '포트폴리오 설명글 프롬프트',
    icon: '💼',
    category: '포트폴리오',
    tool: 'ChatGPT',
    purpose: '작품 의도와 과정을 보여주는 설명글 만들기',
    description: '결과물 나열이 아니라 문제, 해결, 사용 툴, 개선점을 정리합니다.',
    prompt: `아래 작업물을 포트폴리오 설명글로 정리해줘.

작업물 이름:
작업 목적:
타깃:
사용 툴:
내가 맡은 작업:
가장 신경 쓴 부분:
어려웠던 점:
해결 방법:
결과물 특징:

출력:
1. 한 줄 소개
2. 작업 배경
3. 디자인/편집 의도
4. 제작 과정
5. 사용 툴과 역할
6. 배운 점 또는 개선점

조건:
취업 포트폴리오에 어울리게 과장 없이 실무적인 문장으로 써줘.`,
    tags: ['포트폴리오', '설명글', '취업'],
    featured: true,
  },
  {
    id: 'self-intro-edit',
    title: '자기소개서 수정 프롬프트',
    icon: '✍️',
    category: '자기소개서',
    tool: 'ChatGPT',
    purpose: '자기소개서 문장 다듬기',
    description: '막연한 표현을 작업 경험 중심으로 바꾸도록 요청합니다.',
    prompt: `아래 자기소개서 문장을 더 구체적이고 자연스럽게 다듬어줘.

지원 분야:
내 경험:
사용 가능한 툴:
강조하고 싶은 장점:
원문:

수정 방향:
1. 추상적인 표현을 구체적인 경험으로 바꿔줘.
2. 디자인/영상/AI 작업 경험이 드러나게 해줘.
3. 너무 과장된 표현은 줄여줘.
4. 면접에서 설명 가능한 문장으로 만들어줘.`,
    tags: ['자기소개서', '취업', '문장수정'],
  },
  {
    id: 'interview-questions',
    title: '면접 예상 질문 프롬프트',
    icon: '🎤',
    category: '면접 준비',
    tool: 'ChatGPT',
    purpose: '작품 기반 면접 질문과 답변 연습',
    description: '포트폴리오 작품을 기준으로 나올 만한 질문을 뽑습니다.',
    prompt: `아래 포트폴리오 작업물을 보고 면접 예상 질문을 만들어줘.

지원 분야:
작업물 설명:
사용 툴:
작업 과정:
어려웠던 점:
개선한 점:

출력:
1. 자주 나올 질문 10개
2. 질문 의도
3. 답변 방향
4. 답변 예시
5. 피해야 할 답변

조건:
실제 면접처럼 꼬리 질문도 포함해줘.`,
    tags: ['면접', '포트폴리오', '답변'],
  },
  {
    id: 'class-summary',
    title: '수업 요약 프롬프트',
    icon: '📚',
    category: '수업 요약',
    tool: 'Gemini Notebook / ChatGPT',
    purpose: '수업 내용을 복습 가능한 문서로 정리',
    description: '핵심 기능, 작업 순서, 자주 하는 실수 중심으로 수업을 다시 볼 수 있게 만듭니다.',
    prompt: `아래 수업 내용을 복습용 요약본으로 정리해줘.

수업 주제:
배운 프로그램:
수업 필기:
실습 결과물:
헷갈렸던 부분:

정리 형식:
1. 오늘 배운 핵심 개념
2. 작업 순서
3. 자주 하는 실수
4. 해결 방법
5. 다음에 작업할 때 볼 체크리스트
6. 시험 또는 포트폴리오에 연결되는 포인트

조건:
기능 이름만 나열하지 말고 언제 쓰는지 중심으로 정리해줘.`,
    tags: ['수업복습', '요약', '체크리스트'],
  },
];

prompts.push(...promptAdditions, ...videoPromptAdditions);

prompts.push(
  {
    id: 'shorts-hook',
    title: '쇼츠 첫 3초 후킹 프롬프트',
    icon: '⚡',
    category: '쇼츠 후킹',
    tool: 'ChatGPT',
    purpose: '처음 3초에 시선을 잡는 문장 만들기',
    description: '영상 주제와 타깃을 넣으면 질문형, 반전형, 공감형 후킹을 여러 개 뽑습니다.',
    whenToUse: '숏폼 시작이 밋밋해서 이탈이 걱정될 때 사용합니다.',
    inputFields: ['영상 주제', '타깃', '말투', '보여줄 첫 장면', '금지 표현'],
    prompt: `아래 주제로 쇼츠 첫 3초 후킹 문구를 만들어줘.

영상 주제:
타깃:
첫 장면:
말투:
피해야 할 표현:

출력:
1. 질문형 후킹 5개
2. 반전형 후킹 5개
3. 공감형 후킹 5개
4. 가장 추천하는 문구 3개
5. 각 문구에 어울리는 첫 화면 자막과 이미지 아이디어

조건:
모바일 자막 기준으로 짧고 바로 이해되게 써줘.`,
    repairPrompt: '문장이 너무 광고 같아. 더 자연스럽고 친구에게 말하듯 짧게 바꿔줘.',
    relatedRecipes: ['flow-premiere-shortform'],
    tags: ['쇼츠', '후킹', '영상'],
  },
  {
    id: 'flow-scene-prompt',
    title: 'Flow 장면별 이미지 프롬프트',
    icon: '🎞️',
    category: 'Flow 배경',
    tool: 'Flow',
    purpose: '컷별 장면 이미지를 같은 스타일로 만들기',
    description: '대본의 각 컷을 배경, 인물, 행동, 감정으로 나눠 이미지 프롬프트화합니다.',
    whenToUse: '숏폼 대본은 있는데 컷별 이미지 소스가 필요할 때 사용합니다.',
    inputFields: ['컷 번호', '장소', '캐릭터', '행동', '감정', '스타일'],
    prompt: `아래 컷 설명을 Flow 이미지 프롬프트로 바꿔줘.

영상 주제:
컷 번호:
장소:
등장 캐릭터:
캐릭터 행동:
감정:
배경 분위기:
색감:
스타일:

조건:
세로형 숏폼 영상에 어울리게 만들어줘.
이전 컷과 같은 캐릭터와 같은 스타일이 유지되게 해줘.
자막이 들어갈 여백을 남겨줘.
이미지 안에 글자는 넣지 말아줘.`,
    repairPrompt: '이 컷의 배경이 너무 복잡해. 캐릭터와 자막이 잘 보이도록 더 단순하게 다시 써줘.',
    relatedRecipes: ['flow-premiere-shortform'],
    tags: ['Flow', '장면', '스토리보드'],
  },
  {
    id: 'premiere-edit-plan',
    title: 'Premiere 편집 순서 정리 프롬프트',
    icon: '🎬',
    category: '영상 대본',
    tool: 'ChatGPT',
    purpose: '이미지 소스를 Premiere 편집 순서로 바꾸기',
    description: 'Flow 이미지 목록을 클립 배치, 중첩, 키프레임 작업표로 정리합니다.',
    whenToUse: '소스는 있는데 Premiere 타임라인 구성 순서가 막힐 때 사용합니다.',
    inputFields: ['영상 길이', '소스 목록', '움직임', '자막 위치', 'BGM 분위기'],
    prompt: `아래 소스 목록으로 Premiere Pro 편집 순서를 정리해줘.

영상 길이:
시퀀스 비율:
이미지 소스 목록:
캐릭터 PNG 목록:
배경 이미지:
자막 문구:
BGM 분위기:

출력:
1. 타임라인 구성 순서
2. 각 이미지 클립 길이
3. 중첩 시퀀스로 묶을 부분
4. 위치 키프레임 적용 위치
5. 배경 이동 방향
6. 내보내기 전 체크리스트`,
    repairPrompt: '초보자가 따라 할 수 있게 메뉴 이름과 작업 순서를 더 구체적으로 다시 써줘.',
    relatedRecipes: ['premiere-walking-character', 'flow-premiere-shortform'],
    tags: ['Premiere', '편집순서', '키프레임'],
  },
  {
    id: 'thumbnail-copy',
    title: '유튜브 썸네일 문구 프롬프트',
    icon: '🖼️',
    category: '이미지 생성',
    tool: 'ChatGPT',
    purpose: '작은 화면에서도 읽히는 썸네일 문구 만들기',
    description: '긴 제목을 2줄 이내의 강한 썸네일 문구로 줄입니다.',
    whenToUse: '영상 제목은 있는데 썸네일에 넣을 짧은 문장이 필요할 때 사용합니다.',
    inputFields: ['영상 주제', '핵심 반전', '타깃', '금지 표현'],
    prompt: `아래 영상에 맞는 유튜브 썸네일 문구를 만들어줘.

영상 제목:
영상 주제:
타깃:
가장 놀라운 포인트:
원하는 분위기:

조건:
문구는 2줄 이내로 만들어줘.
모바일에서 읽히게 10자 안팎의 짧은 후보를 많이 제안해줘.
과장 광고처럼 보이는 표현은 피하고, 궁금증이 생기게 써줘.

출력:
1. 짧은 문구 후보 15개
2. 추천 상위 5개
3. 문구별 이미지 구도 아이디어`,
    repairPrompt: '문구가 너무 길어. 썸네일에 바로 넣을 수 있게 더 짧고 강하게 줄여줘.',
    relatedRecipes: ['youtube-thumbnail'],
    tags: ['썸네일', '유튜브', '후킹'],
  },
  {
    id: 'instagram-feed',
    title: '인스타 피드 디자인 기획 프롬프트',
    icon: '📱',
    category: '카드뉴스',
    tool: 'ChatGPT / Canva',
    purpose: '인스타 피드 3~6장 흐름 만들기',
    description: '피드 목적, 첫 장 문구, 카드별 메시지, 이미지 방향을 정리합니다.',
    whenToUse: '인스타 피드나 카드형 콘텐츠를 빠르게 기획할 때 사용합니다.',
    inputFields: ['주제', '브랜드 톤', '카드 수', 'CTA'],
    prompt: `아래 조건으로 인스타 피드 디자인 기획안을 만들어줘.

주제:
브랜드/계정 분위기:
타깃:
카드 수:
마지막 행동 유도:

출력:
1. 첫 장 후킹 문구 5개
2. 카드별 제목과 본문
3. 카드별 이미지 또는 아이콘 아이디어
4. 추천 색상 분위기
5. Canva 또는 Photoshop 작업 순서

조건:
한 장에는 한 메시지만 넣어줘.`,
    repairPrompt: '내용이 너무 설명적이야. 인스타 피드처럼 짧고 넘기기 좋은 문장으로 다시 줄여줘.',
    relatedRecipes: ['instagram-feed-design'],
    tags: ['인스타', '피드', '카드뉴스'],
  },
  {
    id: 'before-after-description',
    title: 'Before / After 설명 프롬프트',
    icon: '🔁',
    category: '포트폴리오',
    tool: 'ChatGPT',
    purpose: '보정 전후 또는 리디자인 개선점을 설명하기',
    description: '작품의 변화 포인트를 포트폴리오 문장으로 정리합니다.',
    whenToUse: '보정, 리디자인, 상세페이지 개선 작업을 설명해야 할 때 사용합니다.',
    inputFields: ['작업 전 문제', '수정한 부분', '사용 툴', '결과'],
    prompt: `아래 Before / After 작업을 포트폴리오 설명으로 정리해줘.

작업 전 문제:
작업 목표:
수정한 부분:
사용 툴:
가장 신경 쓴 점:
결과:

출력:
1. 한 줄 요약
2. Before 문제점
3. After 개선점
4. 사용 기능과 이유
5. 배운 점

조건:
원본을 비난하는 말투가 아니라 개선 과정 중심으로 써줘.`,
    repairPrompt: '문장이 너무 추상적이야. 실제 수정한 기능과 판단 이유가 보이게 다시 써줘.',
    relatedRecipes: ['portfolio-organizing'],
    tags: ['포트폴리오', 'BeforeAfter', '설명'],
  },
  {
    id: 'ai-tool-use-history',
    title: 'AI 사용 내역 정리 프롬프트',
    icon: '🤖',
    category: '포트폴리오',
    tool: 'ChatGPT',
    purpose: '포트폴리오에 AI 활용 과정을 투명하게 정리',
    description: 'AI가 한 일과 내가 판단하고 수정한 일을 구분해서 설명합니다.',
    whenToUse: '작업물에 AI를 썼지만 포트폴리오에 어떻게 써야 할지 고민될 때 사용합니다.',
    inputFields: ['사용 AI툴', 'AI가 만든 것', '내가 수정한 것', '최종 툴'],
    prompt: `아래 작업의 AI 사용 내역을 포트폴리오용으로 정리해줘.

작업명:
사용한 AI 도구:
AI가 도와준 부분:
내가 직접 수정한 부분:
후처리 프로그램:
최종 판단 기준:

출력:
1. AI 활용 한 줄 요약
2. AI 사용 단계
3. 직접 편집한 단계
4. 결과물 완성도를 높인 판단
5. 면접에서 설명할 답변 예시`,
    repairPrompt: 'AI가 다 한 것처럼 보이지 않게, 내가 판단하고 수정한 부분을 더 강조해줘.',
    relatedRecipes: ['portfolio-organizing'],
    tags: ['AI활용', '포트폴리오', '면접'],
  },
  {
    id: 'kakao-share-summary',
    title: '카카오톡 공유 요약 프롬프트',
    icon: '💬',
    category: '카카오톡 공유 요약',
    tool: 'ChatGPT',
    purpose: '자료 링크나 작업 결과를 카카오톡으로 짧게 공유',
    description: '링크만 던지지 않고 무엇을 보면 되는지 3줄로 정리합니다.',
    whenToUse: '수업 자료, 포트폴리오, 과제 결과 링크를 카카오톡으로 전달할 때 사용합니다.',
    inputFields: ['공유 대상', '링크 목적', '핵심 내용', '요청 행동'],
    prompt: `아래 내용을 카카오톡으로 공유하기 좋게 3줄 요약해줘.

공유 대상:
공유할 자료:
자료를 봐야 하는 이유:
상대가 해주면 좋은 행동:
링크:

조건:
첫 줄에서 무엇인지 바로 알 수 있게 해줘.
너무 딱딱하지 않지만 가벼워 보이지 않게 써줘.
마지막 줄에는 확인 또는 피드백 요청을 자연스럽게 넣어줘.`,
    repairPrompt: '너무 길어. 카카오톡 미리보기에서 읽기 좋게 더 짧게 줄여줘.',
    relatedRecipes: ['class-summary'],
    tags: ['카카오톡', '공유', '요약'],
  },
  {
    id: 'notion-portfolio',
    title: '노션 포트폴리오 구성 프롬프트',
    icon: '🌐',
    category: '포트폴리오',
    tool: 'ChatGPT',
    purpose: '노션이나 웹 포트폴리오 목차 만들기',
    description: '온라인 포트폴리오의 첫 화면, 작품 리스트, 상세 페이지 구조를 잡습니다.',
    whenToUse: 'PDF 외에 링크로 보여줄 포트폴리오를 만들고 싶을 때 사용합니다.',
    inputFields: ['지원 분야', '대표작', '보여줄 강점', '연락 방법'],
    prompt: `아래 정보를 바탕으로 노션/웹 포트폴리오 구성을 만들어줘.

지원 분야:
대표 작업물:
강조하고 싶은 역량:
사용 가능한 툴:
연락 방법:

출력:
1. 첫 화면 구성
2. 작품 목록 섹션
3. 작품 상세 페이지 템플릿
4. 자기소개 섹션
5. AI 활용 이력 섹션
6. 연락 섹션

조건:
채용 담당자가 1분 안에 핵심을 볼 수 있게 구성해줘.`,
    repairPrompt: '페이지가 너무 길어. 첫 화면에서 대표작과 강점이 바로 보이게 압축해줘.',
    relatedRecipes: ['portfolio-organizing'],
    tags: ['노션', '포트폴리오', '취업'],
  },
  {
    id: 'resume-sentence',
    title: '지원 분야별 자기소개 한 줄 프롬프트',
    icon: '📌',
    category: '자기소개서',
    tool: 'ChatGPT',
    purpose: '지원서 첫 문장을 명확하게 만들기',
    description: '내가 어떤 작업을 할 수 있는 사람인지 한 줄로 정리합니다.',
    whenToUse: '자기소개 시작 문장이 너무 평범하거나 추상적일 때 사용합니다.',
    inputFields: ['지원 분야', '대표 작업', '사용 툴', '강점'],
    prompt: `아래 정보를 바탕으로 지원서 첫 문장 후보를 만들어줘.

지원 분야:
대표 작업:
사용 가능한 툴:
강점:
수업에서 만든 결과물:

출력:
1. 담백한 버전 5개
2. 적극적인 버전 5개
3. 포트폴리오 연결형 5개
4. 가장 추천하는 문장 3개

조건:
성실함, 열정 같은 추상어보다 실제 작업 역량이 보이게 써줘.`,
    repairPrompt: '문장이 너무 흔해. 사용 툴과 결과물이 더 구체적으로 보이게 다시 써줘.',
    relatedRecipes: ['self-intro-polish'],
    tags: ['자기소개서', '취업', '문장'],
  },
  {
    id: 'interview-portfolio-answer',
    title: '작업물 면접 답변 프롬프트',
    icon: '🎤',
    category: '면접 준비',
    tool: 'ChatGPT',
    purpose: '대표 작업물을 1분 안에 설명하는 답변 만들기',
    description: '작업 목적, 내 역할, 어려웠던 점, 해결 과정을 면접 답변으로 정리합니다.',
    whenToUse: '포트폴리오 면접에서 작업물을 말로 설명하는 연습이 필요할 때 사용합니다.',
    inputFields: ['작업명', '목적', '내 역할', '어려웠던 점', '결과'],
    prompt: `아래 작업물을 면접에서 1분 안에 설명할 수 있게 답변을 만들어줘.

작업명:
작업 목적:
타깃:
사용 툴:
내가 맡은 부분:
어려웠던 점:
해결 방법:
결과:

출력:
1. 30초 답변
2. 1분 답변
3. 예상 꼬리 질문 5개
4. 피해야 할 답변

조건:
툴 기능 설명보다 내가 어떤 판단을 했는지가 보이게 써줘.`,
    repairPrompt: '답변이 외운 것 같아. 더 자연스럽고 실제 경험을 말하는 톤으로 바꿔줘.',
    relatedRecipes: ['interview-answer-prep'],
    tags: ['면접', '포트폴리오', '답변'],
  },
  {
    id: 'source-license-check',
    title: '디자인 소스 라이선스 확인 프롬프트',
    icon: '⚖️',
    category: '수업 요약',
    tool: 'ChatGPT',
    purpose: '다운로드 소스 사용 전 확인할 항목 정리',
    description: '무료 이미지, 폰트, 아이콘, 목업의 사용 조건을 체크리스트로 바꿉니다.',
    whenToUse: 'Freepik, Flaticon, 폰트 사이트에서 소스를 받기 전 사용 조건이 헷갈릴 때 사용합니다.',
    inputFields: ['사이트명', '소스 종류', '사용 목적', '라이선스 문구'],
    prompt: `아래 라이선스 문구를 수업생이 이해하기 쉬운 체크리스트로 바꿔줘.

사이트명:
소스 종류:
사용 목적:
라이선스 문구:

출력:
1. 사용 가능해 보이는 범위
2. 주의해야 할 조건
3. 출처 표기 필요 여부
4. 상업적 사용 확인 항목
5. 제출 전 체크리스트

주의:
법률 자문처럼 단정하지 말고, 확인해야 할 항목 중심으로 정리해줘.`,
    repairPrompt: '너무 어렵게 설명했어. 수업생이 체크할 항목만 짧게 다시 정리해줘.',
    relatedRecipes: ['portfolio-organizing'],
    tags: ['라이선스', '소스', '체크리스트'],
  },
);

for (const prompt of prompts) {
  if (prompt.category === 'Flow' && prompt.id.includes('background')) prompt.category = 'Flow 배경';
  if (prompt.category === 'Flow' && prompt.id.includes('walking')) prompt.category = '걷는 캐릭터';
  if (prompt.category === 'Flow') prompt.category = 'Flow 캐릭터';
  if (prompt.category === '캐릭터 생성') prompt.category = 'Flow 캐릭터';
  prompt.whenToUse = prompt.whenToUse || prompt.description;
  prompt.inputFields = prompt.inputFields || ['주제', '대상', '결과물 형식', '톤', '피해야 할 표현'];
  prompt.repairPrompt = prompt.repairPrompt || '결과가 너무 일반적이야. 수업 과제에 바로 쓸 수 있게 더 구체적인 단계와 예시로 다시 작성해줘.';
  prompt.relatedRecipes = prompt.relatedRecipes || [];
}
