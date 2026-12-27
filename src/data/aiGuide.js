// 클로드와 챗GPT 활용법. 2026.12.27에 공식 안내를 읽고 썼다. 요금은 자주 바뀌어서 숫자로 적지 않는다.
// who: claude | chatgpt | both, plan: 무료 | 무료(횟수 제한) | 유료
export const guideJobs = [
  { id: 'script', group: '글', who: 'claude', plan: '무료', title: '쇼츠 대본과 장면표 쓰기', tool: '클로드 Docs', get: '댓글로 고칠 수 있는 문서', how: ['"문서로 만들어 줘"라고 붙여 부탁해요.', '고칠 문장을 끌어 선택하고 댓글에 @Claude와 함께 고칠 점을 적어요.', 'Share > Export에서 Word나 PDF로 받아요.'], prompt: '"[주제]"로 30초 쇼츠 대본을 문서로 만들어 줘.\n첫 문장은 3초 안에 궁금하게, 전체는 6장면.\n장면마다 읽을 문장, 화면에 보일 모습, 그림 AI에 넣을 주문(세로 9:16)을 표로 정리해 줘.\n쓰기 전에 필요한 질문이 있으면 먼저 해 줘.', care: '문서를 지우면 되살릴 수 없어요. 지우기 전에 파일로 받아 둬요.', url: 'https://support.claude.com/en/articles/16923645-get-started-with-claude-docs' },
  { id: 'cardtext', group: '글', who: 'chatgpt', plan: '무료', title: '카드뉴스 글과 영상 설명글 다듬기', tool: '챗GPT 글쓰기 상자', get: '대화 안에서 바로 고친 글', how: ['초안을 부탁하면 고칠 수 있는 글 상자가 나와요.', '마음에 안 드는 부분만 선택해 다시 써 달라고 해요.', '다 됐으면 복사해서 카드뉴스 만들기에 붙여넣어요.'], prompt: '[주제]로 인스타 카드뉴스 글을 써 줘.\n장마다 첫 줄은 제목(12자 안팎), 그 아래 본문 두 줄.\n장과 장 사이는 빈 줄로 나누고 6장으로 끝내 줘. 이모지와 별표는 빼 줘.', care: '화면과 요금제에 따라 글 상자가 안 나올 때도 있어요. 그럴 땐 답을 그대로 복사해요.', url: 'https://help.openai.com/en/articles/20001246-working-with-writing-blocks-and-code-blocks-in-chatgpt', link: ['/make/card-news', '카드뉴스 만들기 열기'] },
  { id: 'character', group: '그림', who: 'chatgpt', plan: '무료(횟수 제한)', title: '캐릭터와 배경 그림 만들기', tool: '챗GPT 이미지', get: '그림 파일', how: ['캐릭터 그림과 배경 그림을 함께 올려요.', '"1번은 인물, 2번은 배경"처럼 번호와 할 일을 적어요.', '꼭 지킬 특징은 고칠 때마다 다시 적어요.'], prompt: '1번 그림은 캐릭터, 2번 그림은 배경이야.\n1번 캐릭터를 2번 배경에 자연스럽게 세워 줘.\n꼭 지킬 것: [노란 목도리], [짧은 뿔 두 개], [둥근 주둥이].\n비율은 세로 9:16, 글자는 넣지 마.', care: '실제 사람 사진은 허락을 받고 올려요. 클로드는 사진이나 삽화를 그려 주지 않아요.', url: 'https://openai.com/academy/image-generation/' },
  { id: 'fix-image', group: '그림', who: 'chatgpt', plan: '무료(횟수 제한)', title: '그림에서 한 곳만 고치기', tool: '챗GPT 이미지 댓글', get: '손, 배경, 글자만 바뀐 그림', how: ['그림을 누르고 위쪽 도구에서 댓글을 골라요. 휴대폰은 편집이에요.', '바꿀 곳을 콕 집고 내용을 적어 보내요.', '세로, 가로를 바꿀 때는 크기 조정을 써요.'], prompt: '여기 손가락만 다섯 개로 자연스럽게 고쳐 줘. 얼굴, 옷, 배경은 그대로 둬.', care: '안 고른 곳도 조금 바뀔 수 있어요. 고치기 전 그림을 먼저 저장해요.', url: 'https://help.openai.com/ko-kr/articles/9055440-editing-your-images-with-chatgpt-images' },
  { id: 'site-draft', group: '웹', who: 'claude', plan: '무료', title: '자기소개 웹페이지 시안 뽑기', tool: '클로드 디자인', get: 'HTML, PNG, PDF 파일', how: ['입력창의 Output에서 Design을 골라요.', '결과 화면에서 글자를 직접 고치거나 요소에 댓글을 달아요.', 'Share > Export에서 HTML이나 PNG로 받아요.'], prompt: '내 소개 웹페이지 첫 화면 시안을 서로 다른 느낌으로 3개 만들어 줘.\n나는 [하는 일]이고, 보는 사람은 [채용 담당자]야.\n넣을 것: 이름, 한 줄 소개, 작품 3개 자리, 연락 버튼.\n경력은 내가 준 것만 쓰고 지어내지 마. 휴대폰 화면도 같이 보여 줘.', care: '지난 판으로 되돌리는 기능이 아직 없어요. 크게 고치기 전에 내보내 둬요.', url: 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design', link: ['/class/web-intro-site', '자기소개 웹 실습 보기'] },
  { id: 'publish', group: '웹', who: 'chatgpt', plan: '유료', title: '만든 페이지를 바로 공개하기', tool: '챗GPT Sites', get: '누구나 여는 주소', how: ['"사이트로 만들어 줘"라고 하거나 @Sites를 불러요.', '볼 수 있는 사람을 정하고 공개해요.'], prompt: '이 내용으로 한 쪽짜리 소개 사이트를 만들어 줘. 공개하기 전에 개인정보로 보이는 부분을 목록으로 먼저 알려 줘.', care: '전체 공개는 정말 누구나 봐요. 전화번호와 집 주소는 빼요. 무료로 공개하고 싶으면 수업에서 한 깃허브와 버셀을 써요.', url: 'https://chatgpt.com/features/sites/' },
  { id: 'contest', group: '자료', who: 'claude', plan: '무료', title: '공모전 공고를 표로 옮기기', tool: '클로드 파일 올리기와 Sheets', get: '마감일, 자격, 제출물 표', how: ['+ > Add files or photos로 공고 PDF를 올려요.', '"시트로 만들어 줘"라고 하면 표가 나와요.', '엑셀 파일로 받아 달력에 마감일을 옮겨요.'], prompt: '첨부한 공모전 공고에서 마감 일시, 참가 자격, 제출물 형식과 개수, 심사 기준, 저작권 조건을 뽑아 시트로 만들어 줘.\n공고에 없는 칸은 "공고에 없음"이라고 적고 추측하지 마.\n칸마다 몇 쪽에 있는지도 적어 줘.', care: '마감일과 자격은 공고 원문을 눈으로 한 번 더 봐요. 시트는 차례로 열리는 중이라 안 보이면 표로 달라고 해요.', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude', link: ['/class/design-contest', '공모전 실습 보기'] },
  { id: 'research', group: '자료', who: 'chatgpt', plan: '무료(횟수 제한)', title: '주제 하나를 깊게 조사하기', tool: '챗GPT 심층 리서치', get: '출처가 달린 보고서', how: ['입력창의 +에서 심층 리서치를 골라요.', '먼저 나오는 조사 계획을 읽고 고쳐요.', 'PDF나 워드로 받아요.'], prompt: '[공모전 주제]와 비슷한 국내 사례 5개를 조사해 줘. 공식 기관과 언론 기사만 보고, 사례마다 원문 주소를 붙여 줘. 비슷한 로고가 있는지도 확인할 곳을 알려 줘.', care: '무료는 횟수가 적어요. 물어볼 것을 모아서 한 번에 부탁해요. 출처는 꼭 열어 봐요.', url: 'https://chatgpt.com/features/deep-research/' },
  { id: 'stuck', group: '배우기', who: 'both', plan: '무료(횟수 제한)', title: '막힌 포토샵 화면 물어보기', tool: '클로드, 챗GPT에 캡처 붙이기', get: '눌러 볼 순서 3개', how: ['Windows는 Win+Shift+S로 화면을 잘라요.', '입력창에 Ctrl+V로 붙여요.', '작은 글자는 그 부분만 크게 잘라 한 장 더 붙여요.'], prompt: '첨부한 화면은 한글판 포토샵이야. 나는 [사진을 동그라미 안에 넣기]를 하려고 [Alt를 누르고 레이어 사이를 클릭]했는데 [사진이 사라졌어].\n화면에서 원인으로 보이는 것을 찾고, 눌러 볼 순서를 3개만 알려 줘. 나는 왕초보야.', care: 'AI는 화면 속 작은 글자를 잘못 읽기도 해요. 카톡 창과 이름은 가리고 찍어요.', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude', link: ['/fix', '막혔을 때에서 먼저 찾기'] },
  { id: 'study', group: '배우기', who: 'chatgpt', plan: '무료', title: '답 대신 질문으로 배우기', tool: '챗GPT 공부 모드', get: '한 단계씩 풀어 가는 연습', how: ['도구 메뉴나 아래 공식 안내에서 공부 모드를 켜요.', '답을 다 알려 달라고 하지 말고 내 생각을 먼저 말해요.', '끝나면 틀린 것만 다시 내 달라고 해요.'], prompt: '포토샵 레이어 마스크를 배우고 싶어. 한 번에 질문 하나씩 던지면서 가르쳐 줘. 내가 틀리면 답을 바로 주지 말고 힌트를 하나만 줘.', care: '메뉴 이름은 프로그램 버전마다 달라요. 실제 화면과 다르면 화면이 맞아요.', url: 'https://chatgpt.com/features/study-mode/', link: ['/practice/mask', '마스크 직접 만져 보기'] },
  { id: 'board', group: '기획', who: 'claude', plan: '무료', title: '영상 아이디어 펼치고 묶기', tool: '클로드 Whiteboards', get: '옮길 수 있는 메모 보드', how: ['"화이트보드로 만들어 줘"라고 해요.', '메모를 끌어 옮기고 필요 없는 것은 지워요.', '"시간 순서로 다시 묶어 줘"처럼 정리를 시켜요.'], prompt: '[우리 동네 빵집 홍보 영상] 아이디어를 화이트보드에 메모 20개로 펼쳐 줘. 그다음 시작, 가운데, 끝으로 묶고 촬영하기 쉬운 것에 표시해 줘.', care: '차례로 열리는 중이라 아직 안 보일 수 있어요. 무료는 보드를 남과 함께 쓸 수 없어요.', url: 'https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards' },
  { id: 'voice', group: '배우기', who: 'both', plan: '무료(횟수 제한)', title: '면접과 발표를 말로 연습하기', tool: '음성 모드', get: '말하면서 받는 되물음', how: ['입력창의 소리 물결 모양을 눌러요.', '먼저 면접관 역할을 맡겨요.', '끝나면 고칠 점을 글로 정리해 달라고 해요.'], prompt: '너는 디자인 회사 면접관이야. 한 번에 질문 하나만 하고, 내 대답이 끝나면 짧게 되물어 줘. 다섯 번 묻고 나면 좋았던 점 하나와 고칠 점 두 개를 글로 정리해 줘.', care: '클로드의 한국어 음성은 시험판이에요. 카메라로 화면을 비추며 묻는 기능은 챗GPT 휴대폰 앱의 유료 요금제에 있어요.', url: 'https://support.claude.com/en/articles/11101966-use-voice-mode' },
];

export const guidePick = [
  ['그림을 새로 그리거나 사진을 고칠 때', 'chatgpt', '클로드는 도형 그림과 시안은 만들지만 사진 같은 그림은 못 만들어요.'],
  ['문서, 표, 발표자료를 직접 만지며 고칠 때', 'claude', '무료에서도 문서, 슬라이드, 시트가 돼요.'],
  ['웹페이지 시안을 파일로 받고 싶을 때', 'claude', 'HTML, PNG, PDF로 내보내요.'],
  ['무료로 긴 조사 보고서가 필요할 때', 'chatgpt', '클로드의 리서치는 유료 요금제에 들어 있어요.'],
  ['질문을 받으며 배우고 싶을 때', 'chatgpt', '공부 모드가 있어요.'],
  ['캡처 한 장으로 물어볼 때', 'both', '둘 다 돼요. 답이 이상하면 다른 쪽에도 물어요.'],
];

export const guideFacts = [
  { who: 'claude', name: '클로드', site: 'https://claude.ai', free: '채팅, 웹 검색, 문서와 시트, 디자인, 파일 만들기, 프로젝트 5개', paid: '리서치, 크롬에서 대신 눌러 주기, 예약 작업, 듀엣', age: '만 18세부터', korean: '왼쪽 아래 프로필 > Language에서 한국어로 바꿔요.', source: 'https://claude.com/pricing' },
  { who: 'chatgpt', name: '챗GPT', site: 'https://chatgpt.com', free: '글 대화, 검색, 프로젝트, 공부 모드. 그림과 파일은 횟수 제한', paid: '예약 작업, Sites, 화면 비추며 묻기, 닷츠', age: '만 13세부터, 18세 미만은 보호자 허락', korean: '프로필 > Settings > General > Language에서 바꿔요.', source: 'https://chatgpt.com/ko-KR/pricing/' },
];

export const guideNews = [
  { who: 'claude', title: '디자인이 채팅 안으로 들어왔어요', body: '따로 있던 디자인 사이트는 12월 14일에 닫혔어요. 이제 채팅에서 바로 만들어요.', url: 'https://claude.com/changelog/claude-design-built-into-claude' },
  { who: 'claude', title: '무료에서도 표와 화이트보드를 만들어요', body: '10월에 문서와 발표자료, 12월에 시트와 화이트보드가 정식으로 열렸어요.', url: 'https://claude.com/changelog/claude-sheets-is-generally-available' },
  { who: 'claude', title: '만든 것을 한곳에서 찾아요', body: 'PC 화면의 Your library에서 채팅과 결과물을 함께 봐요.', url: 'https://claude.com/changelog/your-library' },
  { who: 'chatgpt', title: '나만의 GPT가 없어졌어요', body: '12월 11일에 정리됐어요. 예전 강의의 "GPT 만들기"는 따라 하지 말고 프로젝트나 스킬을 써요.', url: 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq' },
  { who: 'chatgpt', title: '에이전트 모드 단추가 없어졌어요', body: '따로 켜지 않고 할 일을 그대로 적으면 돼요.', url: 'https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt' },
  { who: 'chatgpt', title: '답에 단추와 계산기가 섞여 나와요', body: '10월부터 무료에서도 직접 눌러 보는 답이 나와요.', url: 'https://openai.com/index/gpt-6-for-everyone/' },
];

export const guideRelay = [
  ['클로드', '대본과 장면표를 문서로 써요.', '장면표를 복사해요.'],
  ['챗GPT', '캐릭터와 장면 그림을 만들어요.', '그림을 01, 02로 저장해요.'],
  ['툴킷', '자막 파일 만들기로 목소리에 맞춰 자막을 찍어요.', 'SRT를 받아요.'],
  ['프리미어', '그림, 목소리, 자막을 얹어 마무리해요.', 'MP4로 내보내요.'],
];
