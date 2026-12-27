// 공식 페이지를 읽고 쓴 AI 최신 정보. 고칠 때는 공식 주소를 다시 열어 보고 checkedAt도 함께 바꾼다.
// 가격, 크레딧, 무료 횟수는 자주 바뀌어서 숫자로 적지 않는다.
export const checkedAt = '2026.12.27';

export const aiChanges = [
  { id: 'gemini-notebook', tag: '이름 바뀜', title: 'NotebookLM이 Gemini Notebook이 됐어요', body: '2026년 7월에 이름이 바뀌었어요. 하던 방식은 그대로이고, 노트북이 제미나이 앱과도 이어져요.', todo: '검색할 때 두 이름을 모두 써 봐요.', url: 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/', source: '구글 블로그' },
  { id: 'custom-gpt', tag: '사라짐', title: '챗GPT의 나만의 GPT가 12월 11일에 정리됐어요', body: '직접 만든 GPT는 플러그인과 스킬로 옮기는 방식으로 바뀌었어요. 일부 회사와 학교 계정은 더 늦게 끝나요.', todo: '예전 강의의 "GPT 만들기"는 따라 하지 말고 프로젝트에 자료와 지시를 넣어 써요.', url: 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq', source: 'OpenAI 고객센터' },
  { id: 'agents-korea', tag: '새로 나옴', title: 'AI 비서가 한꺼번에 나왔어요', body: '12월에 메타 뮤즈와 제미나이 에이전트가 한국에 나왔고, 클로드 듀엣은 시험판을 벗어났어요. 챗GPT의 닷츠도 Plus에 차례로 열리고 있어요.', todo: '연결하기 전에 AI 비서 화면의 다섯 가지부터 읽어요.', url: 'https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/', source: '메타 뉴스룸' },
  { id: 'claude-free', tag: '새로 나옴', title: '클로드 무료에서도 문서, 표, 디자인을 만들어요', body: '10월에 문서와 발표자료와 디자인, 12월에 시트와 화이트보드가 정식으로 열렸어요.', todo: '부탁할 때 "문서로", "시트로"처럼 원하는 모양을 붙여 말해요.', url: 'https://claude.com/changelog/claude-sheets-is-generally-available', source: '클로드 소식' },
  { id: 'gem-skill', tag: '이름 바뀜', title: '제미나이 Gem은 스킬로 바뀌는 중이에요', body: '자주 하는 부탁을 저장해 두는 기능이에요. 입력창에 /를 치고 스킬 이름을 쓰면 불러와요.', todo: '화면에 Gem이 보이면 아직 안 바뀐 계정이에요. 하는 일은 비슷해요.', url: 'https://support.google.com/gemini/answer/18560919?hl=ko', source: '제미나이 고객센터' },
  { id: 'nano-banana-3', tag: '새로 나옴', title: '제미나이와 플로우 그림이 더 똑똑해졌어요', body: '12월에 나노 바나나 3이 들어왔어요. 배경 없는 그림, 물건 하나만 골라 고치기가 돼요.', todo: '누끼용 그림은 "투명 배경 PNG로"라고 부탁해 봐요.', url: 'https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/', source: '구글 블로그' },
  { id: 'chatgpt-images', tag: '새로 나옴', title: '챗GPT 그림에 직접 댓글을 달아 고쳐요', body: '그림 위 고칠 곳에 댓글을 달거나, 대충 그린 스케치로 지시할 수 있어요.', todo: '말로 위치를 설명하기 어려울 때 써요.', url: 'https://openai.com/index/introducing-chatgpt-images-2-5/', source: 'OpenAI' },
  { id: 'sora-end', tag: '사라짐', title: 'Sora 웹과 앱은 2026년 4월에 끝났어요', body: '예전 강의나 블로그에 나오는 Sora 화면은 지금 열리지 않아요.', todo: '영상은 플로우 같은 다른 도구로 연습해요.', url: 'https://community.openai.com/t/full-video-generation-inside-chatgpt/1391602/2', source: 'OpenAI 포럼 직원 답글' },
  { id: 'photoshop-ai', tag: '새로 나옴', title: '포토샵은 그림에 표시하며 지시할 수 있어요', body: 'Markup으로 고칠 곳을 그려서 알려주고, Relight로 조명을 더할 수 있어요. 물건을 지우면 그림자와 반사까지 함께 지워요.', todo: '한글판에서는 이름이 조금 다를 수 있어요. 최신 버전으로 업데이트한 뒤 찾아봐요.', url: 'https://blog.adobe.com/en/publish/2026/08/27/new-photoshop-innovations-bring-you-more-choice-control-at-every-stage-of-your-creative-process', source: '어도비 블로그' },
  { id: 'adobe-assistant', tag: '시험 중', title: '일러스트, 인디자인, 프리미어에 AI 도우미가 생겼어요', body: '말로 부탁하면 작업을 도와주는 AI Assistant가 베타로 나왔어요. 인디자인에는 표기를 점검하는 Check Document도 있어요.', todo: '베타는 바뀔 수 있어요. 시험이나 납품 직전에는 쓰지 않아요.', url: 'https://blog.adobe.com/en/publish/2026/11/10/explore-new-ways-create-across-creative-cloud-adobe-firefly-while-advancing-craft-precision-choice-control', source: '어도비 블로그' },
  { id: 'canva-cora', tag: '새로 나옴', title: '캔바에 Cora라는 AI가 들어왔어요', body: '요소 하나를 고르고 말하면 그것만 고쳐요. 한국어도 돼요. 차례로 열리는 중이라 아직 안 보일 수 있어요.', todo: '전체를 다시 만들지 말고 고칠 요소를 먼저 눌러요.', url: 'https://www.canva.com/help/using-cora/', source: '캔바 도움말' },
  { id: 'vrew-agent', tag: '바뀜', title: '브루는 말로 편집을 부탁할 수 있고, 계정은 한 사람에 하나예요', body: '브루 에이전트가 정식 기능이 됐어요. 12월부터는 여러 사람이 계정 하나를 같이 쓸 수 없어요.', todo: '팀 과제라면 각자 계정을 만들어요.', url: 'https://docs.channel.io/vrew-kr/ko/categories/%EA%B3%B5%EC%A7%80%EC%82%AC%ED%95%AD-6453e84e', source: '브루 공지' },
  { id: 'suno-download', tag: '바뀜', title: '수노는 무료 곡의 사용과 다운로드를 더 따져요', body: '무료로 만든 곡은 돈 버는 곳에 쓸 수 없어요. 나중에 유료로 바꿔도 그 곡의 권리가 저절로 생기지 않아요.', todo: '판매나 광고에 쓸 곡이면 만들기 전에 요금제 조건부터 읽어요.', url: 'https://help.suno.com/en/articles/2425729', source: '수노 도움말' },
];

export const toolTips = [
  { id: 'chatgpt', name: '챗GPT', good: '글, 기획, 그림, 문서 파일을 한곳에서 만들 때', tips: [
    ['먼저 질문하게 시켜요', '"시작하기 전에 필요한 것을 나에게 질문해 줘"라고 붙이면 엉뚱한 결과가 줄어요.', 'https://learn.chatgpt.com/docs/get-started-with-chatgpt'],
    ['그림 속 글자는 따옴표로', '넣을 글자를 따옴표로 묶고 글꼴 느낌, 크기, 위치를 같이 적어요. 브랜드 이름은 한 글자씩 풀어 써요.', 'https://openai.com/academy/image-generation/'],
    ['그대로 둘 것도 적어요', '고칠 때는 한 번에 하나만, 그리고 "나머지는 그대로"를 꼭 붙여요.', 'https://openai.com/academy/image-generation/'],
    ['자주 쓰는 자료는 프로젝트에', '채팅에 붙인 파일은 그 채팅에서만 써요. 여러 번 쓸 자료는 프로젝트의 자료에 넣어요.', 'https://learn.chatgpt.com/docs/projects']],
    care: 'Sites로 만든 웹페이지를 공개하기 전에 개인정보와 남의 자료가 없는지 봐요.' },
  { id: 'gemini', name: '제미나이', good: '검색이 필요한 조사, 빠른 그림, 간단한 웹앱', tips: [
    ['조사 계획을 먼저 고쳐요', 'Deep Research는 조사 시작을 누르기 전에 계획서 수정으로 방향을 바꿀 수 있어요.', 'https://support.google.com/gemini/answer/15719111?hl=ko&co=GENIE.Platform%3DDesktop'],
    ['내 자료만 보고 조사하게 해요', 'Deep Research의 소스에서 구글 검색을 끄면 내가 준 자료만 봐요.', 'https://support.google.com/gemini/answer/15719111?hl=ko&co=GENIE.Platform%3DDesktop'],
    ['색은 색상 코드로 말해요', '"초록색으로"보다 "#456722로"가 정확해요. 글꼴 이름도 알아들어요.', 'https://blog.google/intl/en-mena/product-updates/explore-get-answers/how-to-edit-with-nano-banana-3/'],
    ['문서를 퀴즈로 바꿔요', 'Canvas에서 만든 글을 만들기 메뉴로 웹페이지, 인포그래픽, 퀴즈로 바꿀 수 있어요.', 'https://support.google.com/gemini/answer/16047321?hl=ko&co=GENIE.Platform%3DDesktop']],
    care: 'Canvas 앱 링크를 받은 사람은 앱 안의 내용을 보고 고칠 수 있어요. 개인정보를 넣지 않아요.' },
  { id: 'notebooklm', name: 'Gemini Notebook (옛 NotebookLM)', good: '수업 자료를 넣고 복습, 퀴즈, 발표자료를 만들 때', tips: [
    ['슬라이드는 개요부터 봐요', '최종 렌더링 전에 개요 검토를 켜요. 계속을 누른 뒤에는 개요를 못 고쳐요.', 'https://support.google.com/gemininotebook/answer/16757456?hl=ko'],
    ['파워포인트로 받아요', '슬라이드를 PDF나 PPTX로 내려받아 직접 고칠 수 있어요.', 'https://support.google.com/gemininotebook/answer/16757456?hl=ko'],
    ['자료 이름을 콕 집어요', '자료가 많으면 "5월 14일 수업노트에서 찾아줘"처럼 이름을 말해요.', 'https://support.google.com/gemininotebook/answer/16215270?hl=ko&amp=&co=GENIE.Platform%3DDesktop']],
    care: '웹 주소를 넣으면 글자만 가져와요. 유튜브는 자막이 있는 공개 영상만 읽어요.' },
  { id: 'claude', name: '클로드', good: '긴 글 다듬기, 문서와 화면 시안을 직접 만지며 고칠 때', tips: [
    ['말로만 고치지 않아도 돼요', '만든 디자인의 글자를 직접 고치고, 끌어 옮기고, 요소에 댓글을 달 수 있어요.', 'https://claude.com/product/design'],
    ['배경은 프로젝트, 순서는 스킬', '늘 필요한 자료는 프로젝트에, 반복하는 작업 순서는 스킬에 넣어요.', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
    ['파일로 받아요', '엑셀, 워드, 파워포인트, PDF 파일로 만들어 달라고 할 수 있어요.', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude']],
    care: '새로 가입한 무료 계정은 링크 공유가 바로 안 될 수 있어요. 과제는 파일로 내보내 내요.' },
  { id: 'perplexity', name: '퍼플렉시티', good: '출처가 있는 답이 필요할 때', tips: [
    ['문장으로 물어요', '단어 하나보다 내 상황과 원하는 모양(표, 순서)까지 적은 문장이 좋아요.', 'https://www.perplexity.ai/help-center/en/articles/13645819-tips-for-getting-better-answers-from-perplexity'],
    ['번호를 꼭 눌러요', '답 옆 번호가 출처예요. 과제에 쓰기 전에 원문을 열어 진짜 그런 말이 있는지 봐요.', 'https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work']],
    care: '영상 파일은 말소리만 읽고 화면은 못 봐요.' },
  { id: 'flow', name: '구글 플로우', good: '그림과 영상 소스를 비율까지 정해 만들 때', tips: [
    ['마지막 장면을 다음 시작으로', '영상을 멈추고 프레임 저장을 누르면 그 장면을 다음 영상의 첫 장면으로 쓸 수 있어요. 컷이 자연스럽게 이어져요.', 'https://support.google.com/flow/answer/16935718?hl=ko&co=GENIE.Platform%3DDesktop'],
    ['소재는 단색 배경에 하나만', '캐릭터 사진은 배경이 깨끗하고 주인공만 있는 것이 좋아요.', 'https://support.google.com/flow/answer/16353334?hl=ko&co=GENIE.Platform%3DDesktop'],
    ['이름으로 캐릭터를 불러요', '프롬프트에 @캐릭터이름을 넣으면 저장한 캐릭터가 들어와요.', 'https://support.google.com/flow/answer/16353334?hl=ko&co=GENIE.Platform%3DDesktop']],
    care: '만 18세 이상만 써요. 한국에서는 요금제에 따라 영상에 보이는 워터마크가 붙어요.' },
  { id: 'google-ai-studio', name: '구글 AI 스튜디오', good: '말로 웹앱을 만들 때', tips: [
    ['화면을 콕 집어 고쳐요', '주석 모드(Annotation mode)로 고칠 곳을 표시하고 부탁해요.', 'https://aistudio.google.com/docs/aistudio-build-mode'],
    ['비밀 키는 설정에 넣어요', 'API 키를 코드에 적지 말고 설정의 Secrets에 넣어요.', 'https://aistudio.google.com/docs/aistudio-build-mode']],
    care: '공유받은 사람은 코드를 보고 복사할 수 있고, 그 사람이 쓴 양은 내 한도에서 빠져요.' },
  { id: 'photoshop-gen', name: '포토샵 생성형 기능', good: '배경 늘리기, 물건 지우기, 빈 곳 채우기', tips: [
    ['지울 때는 빈칸으로', '지울 곳을 선택하고 생성형 채우기의 글 칸을 비운 채 생성을 눌러요. 결과는 레이어로 남아요.', 'https://www.adobe.com/kr/creativecloud/roc/blog/photography/photoshop-ai-image-generator.html'],
    ['위치는 그려서 알려줘요', '글로 어려운 위치와 색은 Markup으로 표시해요. 마스크로 가린 부분은 그대로 지켜져요.', 'https://blog.adobe.com/en/publish/2026/08/27/new-photoshop-innovations-bring-you-more-choice-control-at-every-stage-of-your-creative-process']],
    care: '어도비 자체 모델과 다른 회사 모델은 사용 조건이 달라요. 판매할 작업이면 어떤 모델로 만들었는지 확인해요.', link: '/graphic' },
  { id: 'premiere-pro', name: '프리미어 AI 기능', good: '컷이 조금 모자라거나 소리가 겹칠 때', tips: [
    ['모자란 몇 프레임을 늘려요', '생성형 확장(Generative Extend)은 영상은 최대 2초, 소리는 최대 10초까지 이어 붙여요.', 'https://www.adobe.com/products/premiere/extend-video.html']],
    care: '늘린 부분에 얼굴이나 글자가 있으면 이상해지지 않았는지 한 프레임씩 봐요.' },
  { id: 'canva', name: '캔바', good: '카드뉴스, 발표자료를 빨리 만들 때', tips: [
    ['그림 한 장을 레이어로 나눠요', 'Magic Layers는 PNG나 JPG를 고칠 수 있는 조각으로 나눠요. 선이 또렷한 그림이 잘 돼요.', 'https://www.canva.com/help/editable-magic-layers/'],
    ['고칠 것만 누르고 말해요', '요소를 고른 뒤 Cora에 말하면 그 부분만 바뀌어요.', 'https://www.canva.com/help/edit-designs-with-ask-cora/']],
    care: '비슷한 결과가 다른 사람에게도 나올 수 있어요. 로고에는 그대로 쓰지 않아요.' },
  { id: 'vrew', name: '브루', good: '말하는 영상에 자막을 넣을 때', tips: [
    ['틀린 자막만 다시 들려줘요', '잘못된 클립만 골라 다시 음성 분석 > 선택된 클립을 눌러요. 전체를 다시 할 필요가 없어요.', 'https://docs.channel.io/vrew-kr/ko/articles/-브루-490-업데이트-사항을-안내드립니다--078c45fb'],
    ['고를 것만 에이전트에게', '자막이나 그림을 고르고 Vrew 에이전트에 추가를 누르면 그 부분만 부탁할 수 있어요.', 'https://docs.channel.io/vrew-kr/ko/articles/-브루-480-업데이트-사항을-안내드립니다--66c104bd']],
    care: 'AI 목소리가 종료되기도 해요. 완성한 영상은 바로 내보내 저장해요.' },
  { id: 'capcut', name: '캡컷', good: '휴대폰으로 짧은 영상을 마무리할 때', tips: [
    ['자막 전에 언어부터', '자동 캡션을 만들기 전에 말하는 언어를 맞춰요. 이름과 숫자를 먼저 고치고 번역은 그다음이에요.', 'https://www.capcut.com/ko-kr/resource/ai-auto-captions-beginner-guide']],
    care: '기본 음악은 대부분 개인용이에요. 학교나 가게 홍보 영상에는 상업용으로 허락된 소리만 써요.' },
  { id: 'clova-dubbing', name: '클로바더빙', good: '한국어 내레이션을 넣을 때', tips: [
    ['무료로 만든 소리는 출처를 적어요', '무료판은 출처 표기가 필요하고 상업적으로 쓰는 데 제한이 있어요. 영상 설명글에 적어 둬요.', 'https://guide.ncloud-docs.com/docs/clovadubbing-overview']],
    care: '홍보 영상이면 쓰기 전에 이용 조건을 다시 읽어요.' },
  { id: 'elevenlabs', name: '일레븐랩스', good: '감정이 있는 목소리가 필요할 때', tips: [
    ['숫자는 소리 나는 대로', '숫자와 기호를 글자로 풀어 써요. 설정보다 목소리 고르기가 더 중요해요.', 'https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech'],
    ['감정은 대괄호로', '[laughs], [whispers]처럼 적으면 웃거나 속삭여요. 늘 똑같이 되지는 않으니 몇 번 뽑아 골라요.', 'https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4']],
    care: '무료로 만든 소리는 돈 버는 곳에 쓸 수 없어요.' },
  { id: 'suno', name: '수노', good: '영상에 깔 음악을 만들 때', tips: [
    ['한 부분만 바꿔요', '통째로 다시 만들지 말고 "후렴만 합창단으로"처럼 부탁해요.', 'https://suno.com/blog/introducing-v6']],
    care: '무료 곡은 비상업용이에요. AI가 전부 만든 곡은 저작권 보호를 받기 어려워요.' },
  { id: 'runway', name: '런웨이', good: '찍은 영상을 말로 고칠 때', tips: [
    ['동사로 짧게 시켜요', '"배경의 자동차를 지워"처럼 바꿔, 지워, 추가해로 시작해요.', 'https://help.runwayml.com/hc/en-us/articles/52150503729171-Aleph-2-0-Prompting-Guide'],
    ['작게 시험하고 크게 뽑아요', '낮은 해상도로 여러 번 해 보고 마음에 든 것만 크게 만들어요.', 'https://help.runwayml.com/hc/en-us/articles/51601639579667-Creating-with-Runway-Agent']],
    care: '실제 사람의 얼굴을 바꾸는 작업은 허락 없이 하지 않아요.' },
  { id: 'kling', name: '클링', good: '움직임이 큰 장면을 비교해 볼 때', tips: [
    ['초안으로 먼저 봐요', 'Draft Mode로 움직임을 확인하고 완성본만 높은 화질로 뽑아요.', 'https://kling.ai/release-note/release-notes/Kling_4_5_Preview']],
    care: '일반 약관은 허락 없는 상업적 이용을 막고 Kling AI로 만들었다고 적게 해요. 홍보 영상에 쓰기 전에 약관을 꼭 읽어요.' },
];

export const aiSkills = [
  { id: 'five-slots', title: '다섯 칸으로 부탁하기', when: '무엇을 시키든 첫 주문을 쓸 때', bad: '카드뉴스 만들어줘', good: '누구에게(처음 배우는 40대), 무엇을(포토샵 저장 형식), 어떤 모양으로(5장, 장마다 제목 한 줄과 본문 두 줄), 어떤 말투로(쉬운 해요체), 하지 말 것(영어 약자 설명 없이 쓰기)', prompt: '[누구]에게 보여줄 [무엇]을 만들어줘.\n모양: [장수, 길이, 표나 목록]\n말투: [쉬운 해요체]\n꼭 넣을 것: [ ]\n하지 말 것: [ ]', why: '적지 않은 칸은 AI가 마음대로 채워요.' },
  { id: 'ask-first', title: '먼저 질문하게 하기', when: '나도 뭘 원하는지 흐릿할 때', bad: '포트폴리오 소개글 써줘', good: '쓰기 전에 필요한 질문 5개를 한 번에 하나씩 해줘', prompt: '[하려는 일]을 하려고 해. 바로 만들지 말고, 좋은 결과에 꼭 필요한 질문을 한 번에 하나씩 5개까지 해줘. 내 답을 다 들은 다음 만들어줘.', why: '대답하다 보면 내 생각이 정리돼요.' },
  { id: 'one-change', title: '한 번에 하나만 고치기', when: '거의 마음에 드는데 조금 아쉬울 때', bad: '더 예쁘게 다시 해줘', good: '배경만 연한 베이지로 바꾸고 글자와 배치는 그대로 둬', prompt: '이 결과에서 [한 가지]만 [이렇게] 바꿔줘. [지킬 것 1], [지킬 것 2]는 그대로 둬. 바꾼 곳을 한 줄로 알려줘.', why: '여러 개를 바꾸면 좋았던 부분까지 사라져요.' },
  { id: 'show-example', title: '보기를 하나 보여주기', when: '말로 설명하기 어려운 느낌일 때', bad: '감성적인 문장으로', good: '이 문장 같은 느낌으로: "봄은 왔는데 나는 아직 겨울잠"', prompt: '아래 예시의 길이와 말투만 참고해서 [주제]로 새 문장 10개를 써줘. 예시의 단어를 그대로 쓰지 마.\n예시: [내가 좋아하는 문장]', why: '열 마디 설명보다 보기 하나가 정확해요.' },
  { id: 'three-options', title: '세 가지로 받아 고르기', when: '첫 답이 뻔할 때', bad: '제목 하나 추천해줘', good: '방향이 서로 다른 제목 3개와 각각의 장단점', prompt: '[주제]에 대해 방향이 완전히 다른 안 3개를 줘. 안마다 한 줄 요약, 좋은 점, 아쉬운 점을 적고, [내 상황]이면 어느 쪽이 나은지 이유와 함께 골라줘.', why: '비교할 것이 있어야 내 취향을 알 수 있어요.' },
  { id: 'critic', title: '까다로운 검사관 시키기', when: '다 만든 것 같을 때', bad: '이거 괜찮아?', good: '채용 담당자 눈으로 부족한 점 5개를 심한 순서로', prompt: '너는 까다로운 [채용 담당자/인쇄소 직원/첫 방문자]야. 아래 결과물에서 문제를 심한 순서로 5개 찾아줘. 각각 어디가, 왜, 어떻게 고치면 되는지 적어줘. 칭찬은 빼줘.\n\n[붙여넣기]', why: '"괜찮아?"라고 물으면 대부분 괜찮다고 답해요.' },
  { id: 'my-source', title: '내 자료만 보고 답하게 하기', when: '틀리면 안 되는 과제나 공지일 때', bad: '이 과정 설명해줘', good: '붙여넣은 안내문에 있는 내용만, 없으면 없다고', prompt: '아래 자료에 있는 내용만 써서 답해줘. 자료에 없으면 "자료에 없음"이라고 적고 추측하지 마. 문장 끝에 근거가 된 부분을 짧게 옮겨줘.\n\n[자료 붙여넣기]', why: 'AI가 빈칸을 그럴듯하게 지어내는 것을 막아요.' },
  { id: 'fact-check', title: '숫자와 이름은 따로 확인하기', when: '날짜, 가격, 법, 사람 이름이 나올 때', bad: '그대로 복사해 제출', good: '확인할 것 목록을 뽑아 공식 사이트에서 직접 보기', prompt: '방금 답에서 사실 확인이 필요한 날짜, 숫자, 이름, 제도를 표로 뽑아줘. 각각 어느 공식 기관이나 회사 사이트에서 확인해야 하는지도 적어줘.', why: 'AI는 틀려도 자신 있게 말해요.' },
  { id: 'step-by-step', title: '초보자용 순서로 바꾸기', when: '설명이 어려울 때', bad: '쉽게 설명해줘', good: '메뉴 이름과 눌러야 할 버튼까지, 한 단계에 하나씩', prompt: '[프로그램]을 오늘 처음 켠 사람에게 [하려는 일]을 알려줘. 한 단계에 행동 하나만, 눌러야 할 메뉴 이름을 그대로 쓰고, 단계마다 "이렇게 보이면 맞아요"를 붙여줘. 한글판 Windows 기준이야.', why: '확인할 모습이 있어야 어디서 틀렸는지 알 수 있어요.' },
  { id: 'screenshot', title: '화면을 찍어 물어보기', when: '프로그램이 말을 안 들을 때', bad: '포토샵이 안 돼요', good: '레이어 패널까지 보이게 캡처하고, 누른 것과 원한 것 적기', prompt: '첨부한 화면은 [프로그램]이야. 나는 [하려던 일]을 하려고 [누른 것]을 눌렀는데 [일어난 일]이 됐어. 화면에서 원인으로 보이는 것을 찾아 확인할 순서 3개로 알려줘.', why: '캡처할 때 개인정보와 카톡 창은 가려요.' },
  { id: 'save-recipe', title: '잘된 주문을 내 것으로 저장하기', when: '마음에 드는 결과가 나왔을 때', bad: '다음에 또 처음부터', good: '잘된 대화를 빈칸이 있는 양식으로', prompt: '지금까지 대화에서 좋은 결과가 나온 요청을 하나의 프롬프트로 정리해줘. 다음에 바꿔 쓸 부분은 [대괄호]로 비워 두고, 어떤 때 쓰면 좋은지 한 줄로 적어줘.', why: '프로젝트나 스킬에 넣어 두면 매번 설명하지 않아도 돼요.' },
  { id: 'relay', title: '도구를 이어 달리기', when: '큰 과제를 끝까지 만들 때', bad: 'AI 하나로 전부 하기', good: '챗GPT 대본 → 플로우 장면 → 클로바더빙 목소리 → 프리미어 편집', prompt: '[만들 것]을 완성하는 순서를 단계로 나눠줘. 단계마다 어떤 도구를 쓰면 좋은지, 다음 단계에 넘길 파일은 무엇인지, 사람이 꼭 확인할 것은 무엇인지 표로 정리해줘.', why: '도구마다 잘하는 것이 달라요. 넘길 파일을 정해 두면 막히지 않아요.' },
];

export const aiRules = [
  { title: '유튜브에 올릴 때', body: '실제처럼 보이는 AI 장면이나, 진짜 사람이 하지 않은 말과 행동을 넣었다면 업로드할 때 AI 사용 항목에서 예를 골라요. 자막, 색 보정, 비현실적인 만화 그림은 표시하지 않아도 돼요. 표시했다고 노출이 줄지는 않아요.', url: 'https://support.google.com/youtube/answer/14328491?hl=ko', source: '유튜브 고객센터' },
  { title: 'AI 인물로 광고할 때', body: '2026년 6월부터 AI로 만든 가상 인물이 상품을 추천하면 가상인물이라고 적어야 해요. 영상은 인물이 나오는 동안 가까운 곳에, 글은 제목이나 앞부분에 적어요.', url: 'https://www.ftc.go.kr/www/selectBbsNttView.do?bordCd=3&key=12&nttSn=47547&searchCtgry=01%2C02', source: '공정거래위원회' },
  { title: 'AI 기본법의 표시 의무', body: '2026년 1월에 시작된 법의 표시 의무는 AI 서비스를 만드는 회사에 있어요. 도구로 그림이나 영상을 만드는 이용자는 그 대상이 아니에요. 그래도 AI로 만들었다고 밝히면 오해를 막을 수 있어요.', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148959404', source: '대한민국 정책브리핑' },
  { title: '저작권은 누구 것일까요', body: 'AI가 혼자 만든 결과물은 우리나라에서 저작권 등록이 안 돼요. 내가 고르고, 배치하고, 고친 부분만 인정받을 수 있어요. 과정을 파일로 남겨 둬요.', url: 'https://www.copyright.or.kr/eng/doc/etc_pdf/Guide_to_Copyright_Registration_for_Generative_AI-Assisted_Works.pdf', source: '한국저작권위원회' },
  { title: '올리면 안 되는 자료', body: '주민등록번호, 다른 사람의 얼굴과 연락처, 회사의 비공개 자료는 AI에 붙여넣지 않아요. 캡처할 때는 카톡 창과 이름을 가려요.', url: '', source: '' },
];
