// Class resource templates:
// No empty download placeholders. Each card exposes copyable template text and can be downloaded as a .txt file.
export const resourceCategories = [
  '전체',
  'PDF',
  '체크리스트',
  '프롬프트 TXT',
  '수업 요약',
  '디자인 템플릿',
  '포트폴리오 양식',
  '블로그 원고 양식',
  '상세페이지 기획서',
  '영상 제작 체크리스트',
];

const resource = ({
  id,
  title,
  icon,
  type,
  category,
  audience,
  useCase,
  preview,
  template,
  relatedClass,
  tags,
  featured = false,
}) => ({
  id,
  title,
  icon,
  type,
  category,
  audience,
  useCase,
  preview,
  template,
  relatedClass,
  tags,
  featured,
  updatedAt: '2026.05',
});

export const resources = [
  resource({
    id: 'ai-tool-table',
    title: 'AI툴 목적별 정리표',
    icon: '🤖',
    type: '정리표',
    category: 'PDF',
    audience: 'AI툴이 너무 많아 언제 무엇을 써야 할지 헷갈리는 수강생',
    useCase: '작업을 시작하기 전에 글쓰기, 이미지, 영상, 발표, 자료정리 도구를 빠르게 고를 때 사용합니다.',
    preview: 'ChatGPT=원고/기획, Flow=영상 소스, Remove.bg=배경 제거, CapCut=자막 마무리',
    template: `AI툴 목적별 정리표

글쓰기/기획: ChatGPT, Gemini, Claude
자료정리: Gemini Notebook, Perplexity
이미지 생성: Flow, Firefly, Krea, Ideogram
영상 소스: Flow, ElevenLabs
영상 편집: Premiere Pro, CapCut, Clipchamp
디자인 보조: Canva, Freepik AI, Recraft
배경 제거: Remove.bg

작업 시작 질문:
내가 지금 필요한 것은 원고인가, 이미지인가, 편집인가, 자료정리인가?`,
    relatedClass: 'AI 활용 꿀팁',
    tags: ['AI툴', '정리표', '복습'],
    featured: true,
  }),
  resource({
    id: 'useful-sites-table',
    title: '유용한 사이트 모음표',
    icon: '🔗',
    type: '정리표',
    category: '체크리스트',
    audience: '디자인 소스와 AI 사이트를 한 번에 찾고 싶은 수강생',
    useCase: '새 작업을 시작할 때 어떤 사이트에 들어가야 할지 빠르게 확인합니다.',
    preview: '이미지=Unsplash/Pexels, 아이콘=Flaticon, 폰트=눈누, 목업=Mockup World',
    template: `유용한 사이트 모음표

AI: ChatGPT / Flow / Firefly / Canva / Gamma
이미지: Unsplash / Pexels / Pixabay
아이콘: Flaticon / The Noun Project / Icons8
폰트: 눈누 / Google Fonts / Adobe Fonts
목업: Mockup World / Smartmockups / Placeit
색상: Coolors / Adobe Color / Color Hunt
사운드: Pixabay Music / Mixkit / Freesound

다운로드 전 체크:
라이선스 / 출처 표기 / 상업적 사용 / 파일 형식`,
    relatedClass: '유용한 사이트 모음',
    tags: ['사이트', '소스', '라이선스'],
  }),
  resource({
    id: 'design-source-sites',
    title: '디자인 소스 사이트 정리표',
    icon: '🎨',
    type: '디자인 템플릿',
    category: '디자인 템플릿',
    audience: '카드뉴스, 상세페이지, 포스터 소스를 찾는 수강생',
    useCase: '이미지, 아이콘, 폰트, 목업, 배경을 어디서 받아야 할지 정리할 때 사용합니다.',
    preview: 'Freepik, Flaticon, Storyset, Mockup World, Coolors를 작업별로 분류',
    template: `디자인 소스 사이트 정리

이미지: Unsplash / Pexels / Pixabay
벡터/PSD: Freepik / GraphicsFuel
아이콘: Flaticon / Icons8 / The Noun Project
일러스트: unDraw / Storyset / Recraft
폰트: 눈누 / Google Fonts / Fontshare
목업: Mockup World / Smartmockups / Placeit
배경/패턴: Haikei / BGJar

작업 연결:
다운로드 → 라이선스 확인 → Illustrator/Photoshop에서 색상 수정 → 최종 파일에 배치`,
    relatedClass: '디자인 소스 다운받기',
    tags: ['디자인소스', '다운로드', '정리표'],
  }),
  resource({
    id: 'photoshop-shortcuts',
    title: '포토샵 핵심 단축키',
    icon: '⌨️',
    type: '체크리스트',
    category: '체크리스트',
    audience: '포토샵 작업 속도를 올리고 싶은 수강생',
    useCase: '누끼, 마스크, 이동, 변형, 저장 작업 중 손이 느려질 때 봅니다.',
    preview: 'V 이동, Ctrl+T 변형, Ctrl+J 복제, B 브러시, X 전경/배경 전환',
    template: `포토샵 핵심 단축키

V: 이동 도구
M: 선택 도구
W: 빠른 선택/개체 선택
B: 브러시
E: 지우개
G: 그라디언트/페인트통
T: 문자
Ctrl+J: 레이어 복제
Ctrl+T: 자유 변형
Ctrl+S: 저장
Ctrl+Shift+S: 다른 이름 저장
X: 전경색/배경색 전환

수업 팁:
지우개보다 레이어 마스크를 먼저 생각하기.`,
    relatedClass: '그래픽 디자인',
    tags: ['Photoshop', '단축키', '누끼'],
  }),
  resource({
    id: 'illustrator-feature-table',
    title: '일러스트 핵심 기능표',
    icon: '✒️',
    type: '정리표',
    category: '체크리스트',
    audience: '일러스트 기능을 작업 상황별로 복습하는 수강생',
    useCase: '펜툴, 패스파인더, 클리핑 마스크를 어디에 쓰는지 다시 볼 때 사용합니다.',
    preview: '선택도구=전체 이동, 직접선택=점 수정, 패스파인더=도형 조합',
    template: `일러스트 핵심 기능표

선택도구: 전체 오브젝트 이동/크기 조절
직접선택도구: 앵커 포인트와 선 수정
펜툴: 직접 패스 그리기
패스파인더: 도형 합치기/빼기/교차
클리핑 마스크: 도형 안에 이미지 넣기
문자 윤곽선: 인쇄 전 폰트 깨짐 방지
SVG 저장: 웹 아이콘/로고용 벡터 저장
CMYK: 인쇄물 색상 모드

수업 팁:
복잡한 그림도 원, 사각형, 선으로 쪼개서 보기.`,
    relatedClass: '그래픽 디자인',
    tags: ['Illustrator', '펜툴', '패스파인더'],
  }),
  resource({
    id: 'premiere-shortform-checklist',
    title: '프리미어 숏폼 제작 체크리스트',
    icon: '📱',
    type: '영상 제작 체크리스트',
    category: '영상 제작 체크리스트',
    audience: 'Flow 소스를 Premiere에서 숏폼으로 편집하는 수강생',
    useCase: '1080×1920 시퀀스부터 내보내기까지 빠뜨린 단계가 없는지 확인합니다.',
    preview: '시퀀스, 이미지 클립, 중첩, 키프레임, BGM, 자막, 내보내기',
    template: `프리미어 숏폼 제작 체크리스트

□ 시퀀스 크기 1080×1920 확인
□ 이미지 클립 기본 시간 확인
□ 배경 이미지가 화면보다 충분히 큰지 확인
□ 걷기 이미지 순서 1-2-3-4 확인
□ 걷기 클립을 중첩 시퀀스로 묶기
□ 캐릭터 위치 키프레임 적용
□ 배경은 반대 방향으로 천천히 이동
□ BGM 볼륨 조절
□ 자막이 얼굴/상품을 가리지 않는지 확인
□ H.264 MP4로 내보내기`,
    relatedClass: '영상 디자인',
    tags: ['Premiere', '숏폼', 'Flow'],
    featured: true,
  }),
  resource({
    id: 'flow-prompt-pack',
    title: 'Flow 이미지 프롬프트 모음',
    icon: '🌊',
    type: '프롬프트 TXT',
    category: '프롬프트 TXT',
    audience: 'Flow로 캐릭터와 배경을 만드는 수강생',
    useCase: '캐릭터, 배경, 장면, 걷는 캐릭터를 만들 때 복붙해서 씁니다.',
    preview: '전신 캐릭터, 단순 배경, 같은 의상 유지, 자막 공간 확보',
    template: `Flow 이미지 프롬프트 기본형

숏폼 애니메이션에 사용할 [캐릭터/배경/장면] 이미지를 만들어줘.

조건:
- 세로형 숏폼 영상에 어울리는 구도
- 캐릭터는 전신이 보이게
- 배경은 단순하게
- 자막 공간을 남기기
- 이미지 안에 글자는 넣지 않기
- 같은 캐릭터의 얼굴, 의상, 색상 유지

추가 정보:
성별:
나이대:
의상:
표정:
장소:
분위기:
영상 주제:`,
    relatedClass: '영상 디자인',
    tags: ['Flow', '프롬프트', '캐릭터'],
    featured: true,
  }),
  resource({
    id: 'cardnews-template',
    title: '카드뉴스 원고 템플릿',
    icon: '🃏',
    type: '블로그 원고 양식',
    category: '블로그 원고 양식',
    audience: '카드뉴스 원고를 장별로 정리해야 하는 수강생',
    useCase: 'AI 원고를 받은 뒤 Canva나 Photoshop에 넣기 전 구조를 정리합니다.',
    preview: '카드 번호, 제목, 본문, 이미지 아이디어, 디자인 메모',
    template: `카드뉴스 원고 템플릿

주제:
타깃:
카드 수:
톤:

카드 1
제목:
본문:
이미지 아이디어:

카드 2
제목:
본문:
이미지 아이디어:

마지막 카드
요약:
행동 유도:

체크:
□ 한 카드 한 메시지
□ 본문 2줄 이하
□ 마지막 CTA 포함`,
    relatedClass: 'AI 카드뉴스',
    tags: ['카드뉴스', '원고', 'SNS'],
  }),
  resource({
    id: 'detail-plan',
    title: '상세페이지 기획서',
    icon: '🛍️',
    type: '상세페이지 기획서',
    category: '상세페이지 기획서',
    audience: '상세페이지 흐름을 잡기 어려운 수강생',
    useCase: '상품 장점, 고객 고민, 이미지 필요 목록을 정리할 때 사용합니다.',
    preview: '고객 문제, 해결 방식, 장점 3가지, 사용 장면, FAQ',
    template: `상세페이지 기획서

상품명:
타깃:
고객 고민:
핵심 장점:
가격대:
구매 전 걱정:

섹션 구성:
1. 첫 화면 후킹
2. 문제 제기
3. 해결 방식
4. 장점 3가지
5. 사용 장면
6. 상세 정보
7. FAQ
8. 구매 유도

필요 이미지:
- 상품 누끼
- 사용 장면
- 비교 이미지
- 디테일 컷`,
    relatedClass: '상세페이지 만들기',
    tags: ['상세페이지', '기획서', '상품'],
  }),
  resource({
    id: 'portfolio-checklist',
    title: '포트폴리오 점검표',
    icon: '💼',
    type: '포트폴리오 양식',
    category: '포트폴리오 양식',
    audience: '수료 후 포트폴리오를 제출 전 점검하는 수강생',
    useCase: '작품 설명, 이미지 품질, 링크 권한, 파일명, 면접 준비를 확인합니다.',
    preview: '대표작, 작업 의도, 사용 툴, Before/After, 링크 권한',
    template: `포트폴리오 제출 전 점검표

□ 대표작 5~8개 선정
□ 작품별 한 줄 소개
□ 작업 목적과 타깃 작성
□ 사용 툴과 내 역할 작성
□ Before/After 또는 과정 이미지 포함
□ 이미지 해상도 확인
□ PDF 용량 확인
□ 파일명 정리
□ 링크 권한 열림 확인
□ 연락처 확인
□ 면접 답변 1분 버전 준비`,
    relatedClass: '포트폴리오 / 취업',
    tags: ['포트폴리오', '취업', '체크리스트'],
    featured: true,
  }),
  resource({
    id: 'self-intro-template',
    title: '자기소개서 문장 템플릿',
    icon: '✍️',
    type: '포트폴리오 양식',
    category: '포트폴리오 양식',
    audience: '자기소개서 문장이 추상적으로 느껴지는 수강생',
    useCase: '수업 결과물과 사용 툴을 자기소개 문장에 연결할 때 사용합니다.',
    preview: '지원 분야, 대표 작업, 사용 툴, 강점, 성장 방향',
    template: `자기소개서 문장 템플릿

저는 [지원 분야]에서 [대표 작업/결과물]을 만들며
[사용 툴]을 활용해 [문제 해결 방식]을 경험했습니다.

특히 [어려웠던 점]을 해결하기 위해
[구체적인 작업 과정]을 진행했고,
이를 통해 [배운 점/강점]을 키웠습니다.

앞으로 [지원 회사/직무]에서
[기여하고 싶은 방향]으로 성장하고 싶습니다.`,
    relatedClass: '포트폴리오 / 취업',
    tags: ['자기소개서', '취업', '문장'],
  }),
  resource({
    id: 'interview-question-list',
    title: '면접 질문 리스트',
    icon: '🎤',
    type: '체크리스트',
    category: '체크리스트',
    audience: '포트폴리오 면접을 준비하는 수강생',
    useCase: '대표 작업 설명과 꼬리 질문 답변을 미리 준비합니다.',
    preview: '작업 의도, 사용 툴, 어려웠던 점, AI 활용, 개선점',
    template: `면접 질문 리스트

1. 이 작업을 만든 목적은 무엇인가요?
2. 타깃은 누구였나요?
3. 어떤 툴을 사용했고 왜 선택했나요?
4. 가장 어려웠던 점은 무엇인가요?
5. 어떻게 해결했나요?
6. AI는 어떤 단계에서 활용했나요?
7. 직접 수정한 부분은 무엇인가요?
8. 다시 한다면 무엇을 개선하고 싶나요?
9. 팀 작업이라면 어떤 역할을 할 수 있나요?
10. 지원 직무와 이 작업이 어떻게 연결되나요?`,
    relatedClass: '포트폴리오 / 취업',
    tags: ['면접', '질문', '답변'],
  }),
  resource({
    id: 'class-summary-template',
    title: '수업 요약 양식',
    icon: '📚',
    type: '수업 요약',
    category: '수업 요약',
    audience: '수업 후 복습 자료를 직접 만들고 싶은 수강생',
    useCase: '오늘 배운 기능, 작업 순서, 자주 하는 실수, 다음 과제를 정리합니다.',
    preview: '핵심 개념, 작업 순서, 실수 포인트, 체크리스트',
    template: `수업 요약 양식

수업 날짜:
수업 주제:
사용 프로그램:

오늘 배운 핵심:
1.
2.
3.

작업 순서:
1.
2.
3.

자주 막힌 부분:

해결 방법:

다음 작업 체크리스트:
□
□
□`,
    relatedClass: '수업 복습',
    tags: ['수업요약', '복습', '체크리스트'],
  }),
  resource({
    id: 'kakao-summary-template',
    title: '카카오톡 공유 요약 양식',
    icon: '💬',
    type: '수업 요약',
    category: '수업 요약',
    audience: '작업물이나 자료 링크를 짧게 공유해야 하는 수강생',
    useCase: '카카오톡으로 포트폴리오, 과제, 수업 자료 링크를 보낼 때 사용합니다.',
    preview: '첫 줄 요약, 볼 내용, 요청 행동, 링크',
    template: `카카오톡 공유 요약 양식

[자료명/작업명] 공유드립니다.

이 자료에서는 [핵심 내용 1], [핵심 내용 2], [확인할 포인트]를 볼 수 있습니다.

확인 후 [피드백/검토/참고] 부탁드립니다.
링크:`,
    relatedClass: '프롬프트 자료실',
    tags: ['카카오톡', '공유', '요약'],
  }),
  resource({
    id: 'blog-template',
    title: '블로그 글쓰기 구조표',
    icon: '📝',
    type: '블로그 원고 양식',
    category: '블로그 원고 양식',
    audience: '블로그 글의 목차와 첫 문단이 막히는 수강생',
    useCase: '검색 의도에 맞는 제목, 목차, 본문 흐름을 잡을 때 사용합니다.',
    preview: '제목 후보, 첫 문단, H2/H3 목차, 결론, 대표 이미지 문구',
    template: `블로그 글쓰기 구조표

키워드:
독자 고민:
글의 목적:

제목 후보:
1.
2.
3.

첫 문단:

목차:
H2:
H3:

본문 핵심:
1.
2.
3.

결론:
대표 이미지 문구:`,
    relatedClass: 'AI 글쓰기',
    tags: ['블로그', '원고', 'SEO'],
  }),
  resource({
    id: 'shortform-script-structure',
    title: '영상 대본 30초 구조표',
    icon: '🎬',
    type: '영상 제작 체크리스트',
    category: '영상 제작 체크리스트',
    audience: '숏폼 대본과 컷 분할이 어려운 수강생',
    useCase: '30초 영상을 6~8컷으로 나누고 Flow 이미지 소스를 정리합니다.',
    preview: '후킹, 컷 분할, 화면 설명, 자막, Flow 소스',
    template: `30초 숏폼 대본 구조표

영상 주제:
타깃:
핵심 메시지:

0~3초 후킹:

컷 1
대본:
화면:
자막:
필요 소스:

컷 2
대본:
화면:
자막:
필요 소스:

마무리 CTA:

체크:
□ 첫 3초 후킹
□ 컷별 이미지 소스
□ 자막 위치
□ BGM/효과음`,
    relatedClass: '영상 디자인',
    tags: ['숏폼', '대본', 'Flow'],
    featured: true,
  }),
  resource({
    id: 'license-checklist',
    title: '디자인 소스 라이선스 체크리스트',
    icon: '⚖️',
    type: '체크리스트',
    category: '체크리스트',
    audience: '무료 소스를 사용할 때 라이선스가 걱정되는 수강생',
    useCase: '이미지, 폰트, 아이콘, 목업을 다운로드하기 전에 확인합니다.',
    preview: '상업적 사용, 출처 표기, 수정 가능, 재배포 금지, 파일 보관',
    template: `디자인 소스 라이선스 체크리스트

□ 상업적 사용 가능 여부
□ 출처 표기 필요 여부
□ 수정 가능 여부
□ 영상/웹/인쇄 사용 가능 여부
□ 로고 사용 가능 여부
□ 재배포 금지 조건
□ 다운로드 페이지 URL 기록
□ 폰트명/소스명 기록

수업 팁:
무료라고 무조건 자유 사용은 아닙니다. 제출 전 라이선스 조건을 메모하세요.`,
    relatedClass: '디자인 소스',
    tags: ['라이선스', '무료소스', '체크'],
  }),
  resource({
    id: 'mockup-apply-checklist',
    title: '목업 적용 체크리스트',
    icon: '📦',
    type: '포트폴리오 양식',
    category: '포트폴리오 양식',
    audience: '포스터, 카드뉴스, 앱 화면을 목업으로 보여주려는 수강생',
    useCase: 'PSD 목업에 작업물을 넣고 포트폴리오 이미지로 저장할 때 사용합니다.',
    preview: '스마트 오브젝트, 원근, 그림자, 색감, 원본 디자인 병기',
    template: `목업 적용 체크리스트

□ 목업 라이선스 확인
□ 스마트 오브젝트 위치 확인
□ 원본 작업물 비율 맞추기
□ 원근 왜곡 확인
□ 그림자와 밝기 자연스러운지 확인
□ 원본 디자인 이미지도 함께 저장
□ 포트폴리오용 JPG/PNG 저장

수업 팁:
목업은 포장입니다. 실제 작업물 자체가 작게 묻히지 않게 하세요.`,
    relatedClass: '포트폴리오',
    tags: ['목업', '포트폴리오', 'PSD'],
  }),
  resource({
    id: 'color-palette-template',
    title: '색상 팔레트 기록 양식',
    icon: '🎚️',
    type: '디자인 템플릿',
    category: '디자인 템플릿',
    audience: '작업마다 색상이 흔들리는 수강생',
    useCase: '카드뉴스, 포스터, 웹페이지의 메인/보조/강조색을 정리합니다.',
    preview: '메인색, 보조색, 강조색, 배경색, 텍스트색, 사용 위치',
    template: `색상 팔레트 기록 양식

작업명:
분위기:

메인 색상:
사용 위치:

보조 색상:
사용 위치:

강조 색상:
사용 위치:

배경 색상:
텍스트 색상:

체크:
□ 글자 대비 충분함
□ 강조색을 너무 많이 쓰지 않음
□ 모바일에서 확인함`,
    relatedClass: '그래픽 디자인',
    tags: ['색상', '팔레트', '디자인'],
  }),
  resource({
    id: 'font-pairing-template',
    title: '폰트 조합 기록 양식',
    icon: '🔤',
    type: '디자인 템플릿',
    category: '디자인 템플릿',
    audience: '폰트를 많이 써서 디자인이 산만해지는 수강생',
    useCase: '제목, 본문, 강조 폰트를 정리하고 라이선스까지 기록합니다.',
    preview: '제목 폰트, 본문 폰트, 강조 폰트, 사용 범위, 라이선스',
    template: `폰트 조합 기록 양식

작업명:

제목 폰트:
사용 이유:
라이선스:

본문 폰트:
사용 이유:
라이선스:

강조 폰트:
사용 이유:
라이선스:

체크:
□ 폰트 2~3개 이하
□ 모바일 가독성 확인
□ 상업적 사용 가능 여부 확인`,
    relatedClass: '그래픽 디자인',
    tags: ['폰트', '타이포', '라이선스'],
  }),
  resource({
    id: 'flow-character-sheet',
    title: 'Flow 캐릭터 시트 양식',
    icon: '🧬',
    type: '프롬프트 TXT',
    category: '프롬프트 TXT',
    audience: '같은 캐릭터가 계속 바뀌어 고민하는 수강생',
    useCase: 'Flow에서 캐릭터 특징을 고정하고 다음 포즈 생성에 재사용합니다.',
    preview: '얼굴형, 헤어, 의상, 색상, 표정, 바뀌면 안 되는 요소',
    template: `Flow 캐릭터 시트

캐릭터 이름:
성별/나이대:
얼굴형:
헤어스타일:
머리 색:
의상:
의상 색상:
표정:
성격:
그림 스타일:

바뀌면 안 되는 요소:
1.
2.
3.

장면마다 바꿔도 되는 요소:
1.
2.

고정 프롬프트 문장:`,
    relatedClass: '영상 디자인',
    tags: ['Flow', '캐릭터', '프롬프트'],
    featured: true,
  }),
  resource({
    id: 'export-checklist',
    title: '최종 저장 형식 체크리스트',
    icon: '💾',
    type: '체크리스트',
    category: '체크리스트',
    audience: 'JPG, PNG, PDF, MP4 저장 형식이 헷갈리는 수강생',
    useCase: '최종 제출 전에 결과물별 저장 형식을 확인합니다.',
    preview: 'JPG=사진/썸네일, PNG=투명배경, PDF=인쇄/포트폴리오, MP4=영상',
    template: `최종 저장 형식 체크리스트

JPG:
- 사진, 썸네일, 일반 이미지
- 용량이 가볍고 배경 투명 불가

PNG:
- 투명 배경, 로고, 캐릭터 소스
- 용량이 커질 수 있음

PDF:
- 포트폴리오, 인쇄물, 문서 제출
- 폰트/이미지 깨짐 확인

MP4:
- 영상 제출, 쇼츠, 릴스
- 1080×1920 세로형 확인

체크:
□ 최종 크기 확인
□ 파일명 정리
□ 다른 기기에서 열기`,
    relatedClass: '그래픽/영상 공통',
    tags: ['저장', '내보내기', '파일형식'],
  }),
];
