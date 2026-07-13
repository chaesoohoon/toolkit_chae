const makeVideoPrompt = ({
  id,
  title,
  category,
  tool = 'ChatGPT',
  description,
  whenToUse,
  inputFields,
  prompt,
  repairPrompt,
  relatedRecipes = [],
  tags = [],
  difficulty = '초급',
  featured = false,
  caution = '사실, 저작권, 초상권과 도구 이용 조건은 사용자가 최종 확인합니다.',
}) => ({
  id,
  title,
  icon: category === 'OBS 강의 기획' ? 'OBS' : category.includes('영화') || category.includes('시네마틱') ? 'C' : 'SF',
  category,
  tool,
  purpose: category,
  description,
  summary: description,
  whenToUse,
  inputFields,
  prompt,
  repairPrompt: repairPrompt || '결과가 일반적이야. 입력한 타깃과 결과물 조건을 유지하면서 장면, 시간, 대사와 확인 기준을 더 구체적으로 다시 작성해줘.',
  relatedRecipes,
  tags: [category, tool, ...tags],
  difficulty,
  featured,
  popular: featured,
  caution,
  reviewedAt: '2026.07',
  updatedAt: '2026.07',
});

export const videoPromptAdditions = [
  makeVideoPrompt({
    id: 'obs-class-plan',
    title: 'OBS 프로그램 강의 기획 프롬프트',
    category: 'OBS 강의 기획',
    description: '녹화할 프로그램 수업의 장면, 소스, 오디오와 테스트 순서를 준비합니다.',
    whenToUse: 'OBS로 화면 녹화 강의나 온라인 수업을 시작하기 전 사용합니다.',
    inputFields: ['강의 주제', '학습자 수준', '완성 결과물', '녹화 길이', '사용 프로그램', '웹캠 사용 여부'],
    prompt: `아래 조건으로 OBS 프로그램 강의 녹화 계획을 만들어줘.

강의 주제:
학습자 수준:
완성 결과물:
예상 녹화 길이:
사용 프로그램:
웹캠 사용 여부:

출력:
1. 강의 도입·시연·복습 순서
2. 필요한 OBS 장면 목록
3. 장면별 화면 캡처·웹캠·텍스트·오디오 소스
4. 녹화 전 10초 테스트 체크리스트
5. 말실수와 대기 시간을 줄이는 진행 메모
6. Vrew와 Premiere 후반 작업 순서

컴퓨터 사양마다 달라질 수 있는 설정은 절대값으로 단정하지 말아줘.`,
    relatedRecipes: ['obs-program-lecture', 'project-obs-lecture'],
    tags: ['OBS', '화면 녹화', '강의'],
    featured: true,
  }),
  makeVideoPrompt({
    id: 'shortform-idea',
    title: 'AI 숏폼 아이디어 20개 프롬프트',
    category: 'AI 숏폼 아이디어',
    description: '타깃의 문제와 원하는 결과를 바탕으로 반복 가능한 숏폼 주제를 만듭니다.',
    whenToUse: '채널의 콘텐츠 기둥과 첫 시리즈 주제를 정할 때 사용합니다.',
    inputFields: ['타깃 시청자', '전문 분야', '고객 문제', '원하는 행동', '피할 표현'],
    prompt: `아래 정보를 바탕으로 숏폼 아이디어 20개를 만들어줘.

타깃 시청자:
전문 분야:
시청자가 자주 겪는 문제:
영상 후 원하는 행동:
피해야 할 과장 표현:

정보형, 문제 해결형, 비포·애프터형, 공감형, 스토리형으로 나누고 각 아이디어에 후킹 한 문장, 핵심 메시지, 추천 길이, 촬영 없이 만들 수 있는지, 다음 편 아이디어를 표로 정리해줘.`,
    relatedRecipes: ['project-shortform-series'],
    tags: ['숏폼', '쇼츠', '릴스', '아이디어'],
    featured: true,
  }),
  makeVideoPrompt({
    id: 'shortform-hook',
    title: '숏폼 후킹 문구 프롬프트',
    category: '숏폼 후킹 문구',
    description: '질문형, 문제형, 결과형, 비교형, 숫자형과 공감형 후킹을 내용에 맞게 만듭니다.',
    whenToUse: '첫 1~3초 문구와 첫 화면을 정할 때 사용합니다.',
    inputFields: ['영상 주제', '타깃', '확인 가능한 결과', '첫 화면', '금지 표현'],
    prompt: `아래 영상에 맞는 첫 1~3초 후킹 문구를 만들어줘.

영상 주제:
타깃:
영상에서 실제로 확인할 수 있는 결과:
첫 화면:
피해야 할 표현:

질문형, 문제 제시형, 결과형, 비교형, 숫자형, 공감형으로 각각 5개씩 제안하고, 첫 화면에 함께 보여줄 장면도 한 줄로 적어줘. 과장, 공포 조장, 허위 수익 보장은 제외해줘.`,
    relatedRecipes: ['ai-30sec-shorts', 'project-ai-info-shortform'],
    tags: ['후킹', '첫 3초', '완주율'],
    featured: true,
  }),
  ...[
    ['15', '15초 대본', '0~2초 후킹, 2~10초 핵심, 10~15초 결론과 행동 유도'],
    ['30-v2', '30초 대본', '0~3초 후킹, 3~10초 문제, 10~25초 핵심, 25~30초 결론과 행동 유도'],
    ['60', '60초 대본', '0~3초 후킹, 3~15초 상황, 15~45초 설명과 예시, 45~55초 요약, 55~60초 행동 유도'],
  ].map(([slug, label, structure]) =>
    makeVideoPrompt({
      id: `shortform-script-${slug}`,
      title: `AI 숏폼 ${label} 프롬프트`,
      category: `${label}`,
      description: `${structure} 구조로 말하기 쉬운 숏폼 대본을 만듭니다.`,
      whenToUse: `${label} 영상의 음성과 자막 원고를 정할 때 사용합니다.`,
      inputFields: ['주제', '타깃', '핵심 메시지', '근거 또는 예시', '행동 유도', '말투'],
      prompt: `아래 정보로 ${label} 숏폼 대본을 작성해줘.

주제:
타깃:
핵심 메시지:
근거 또는 예시:
원하는 행동 유도:
말투:

구조: ${structure}
출력은 시간, 음성, 화면, 자막 표로 정리하고 한 문장은 짧게 써줘. 영상에 없는 사실을 만들지 말고 행동 유도는 한 가지만 넣어줘.`,
      relatedRecipes: ['ai-30sec-shorts'],
      tags: ['숏폼 대본', label],
      featured: slug === '30-v2',
    }),
  ),
  makeVideoPrompt({
    id: 'shot-storyboard',
    title: '컷별 숏폼 스토리보드 프롬프트',
    category: '컷별 스토리보드',
    description: '대본을 컷 번호, 시간, 화면, 자막, 음성, 효과음과 도구 표로 바꿉니다.',
    whenToUse: '이미지와 영상을 생성하기 전에 5~8개 컷을 계획할 때 사용합니다.',
    inputFields: ['전체 대본', '영상 길이', '화면비', '사용 가능 도구', '촬영 여부'],
    prompt: `아래 대본을 세로 숏폼 스토리보드로 바꿔줘.

전체 대본:
영상 길이:
화면비: 9:16
사용 가능 도구:
직접 촬영 여부:

5~8개 컷으로 나누고 컷 번호, 시작·종료 시간, 장면 목적, 화면 구도와 행동, 자막, 음성, 효과음, 필요한 도구, 소스 권리 확인 항목을 표로 정리해줘. 각 컷에는 역할을 하나만 배정해줘.`,
    relatedRecipes: ['project-ai-info-shortform', 'ai-character-shortform'],
    tags: ['스토리보드', '컷 구성', '9:16'],
    featured: true,
  }),
  makeVideoPrompt({
    id: 'ai-scene-image',
    title: 'AI 이미지 장면 프롬프트 설계',
    category: 'AI 이미지 장면 프롬프트',
    description: '피사체, 행동, 장소, 시간, 조명, 구도, 색감, 화면비와 금지 요소를 정리합니다.',
    whenToUse: 'Flow, Firefly, Ideogram, Recraft 등에서 컷별 이미지를 만들 때 사용합니다.',
    inputFields: ['장면 목적', '피사체', '행동', '장소', '시간', '조명', '구도', '색감', '금지 요소'],
    prompt: `아래 장면을 AI 이미지 생성용 프롬프트로 정리해줘.

장면 목적:
피사체와 고정 특징:
행동과 표정:
장소와 시간:
조명:
카메라 거리와 앵글:
렌즈 느낌:
색감과 대비:
화면비:
자막을 둘 공간:
피해야 할 요소:

한국어 설명과 영어 생성 프롬프트를 각각 제공하고, 얼굴·손·문자·로고 오류 확인 항목도 적어줘.`,
    relatedRecipes: ['ai-character-shortform', 'original-movie-teaser'],
    tags: ['Flow', 'AI 이미지', '장면'],
  }),
  makeVideoPrompt({
    id: 'ai-motion-video',
    title: 'AI 영상 움직임 프롬프트',
    category: 'AI 영상 움직임 프롬프트',
    description: '카메라, 인물, 배경, 속도, 조명 변화와 유지할 요소를 분리해 짧은 움직임을 요청합니다.',
    whenToUse: 'Flow, Kling, Runway, Pika에서 정지 이미지를 영상으로 움직일 때 사용합니다.',
    inputFields: ['기준 이미지', '카메라 움직임', '인물 움직임', '배경 움직임', '속도', '유지 요소', '금지 왜곡'],
    prompt: `아래 기준 이미지의 구도와 인물 일관성을 유지하는 AI 영상 프롬프트를 만들어줘.

장면 목적:
카메라 움직임:
인물 움직임:
배경 움직임:
움직임 속도:
조명 변화:
반드시 유지할 얼굴·의상·소품·배경:
피해야 할 왜곡:

한 장면에는 주요 카메라 움직임 한 가지만 사용하고, 짧고 자연스러운 동작으로 한국어와 영어 프롬프트를 제공해줘.`,
    relatedRecipes: ['ai-character-shortform', 'original-movie-teaser'],
    tags: ['Flow', 'Kling', 'Runway', 'Pika', '카메라 움직임'],
    difficulty: '중급',
  }),
  makeVideoPrompt({
    id: 'cinematic-scene',
    title: '시네마틱 장면 설계 프롬프트',
    category: '시네마틱 장면',
    description: '감정, 장면 목적, 구도, 카메라, 조명, 색감과 소리를 하나의 장면으로 설계합니다.',
    whenToUse: '영화 같은 인상을 주는 이미지와 영상 컷을 기획할 때 사용합니다.',
    inputFields: ['이야기 상황', '감정', '인물 행동', '구도', '카메라', '조명', '색감', '소리'],
    prompt: `아래 내용을 독창적인 시네마틱 장면으로 설계해줘.

이야기 상황:
관객이 느낄 감정:
인물의 행동:
장면에서 드러날 단서:
원하는 카메라 거리 또는 앵글:
조명과 시간대:
색감과 대비:
음악·환경음·효과음:

장면 목적, 화면 구도, 카메라 움직임, 조명, 색감, 소리, AI 이미지 프롬프트, AI 영상 프롬프트 순으로 작성해줘. 특정 영화의 장면이나 색감을 그대로 복제하지 말아줘.`,
    relatedRecipes: ['original-movie-teaser', 'quote-cinematic-shortform'],
    tags: ['시네마틱', '구도', '조명', '색감'],
    difficulty: '중급',
    featured: true,
  }),
  makeVideoPrompt({
    id: 'original-film-idea',
    title: '오리지널 가상 영화 아이디어 프롬프트',
    category: '가상 영화 기획',
    description: '장르, 주제, 시대, 장소, 주인공, 갈등, 분위기와 예상 관객으로 독창적인 영화를 기획합니다.',
    whenToUse: '실제로 존재하지 않는 포트폴리오용 영화 티저 콘셉트를 만들 때 사용합니다.',
    inputFields: ['장르', '주제', '시대', '장소', '주인공', '갈등', '분위기', '예상 관객'],
    prompt: `아래 조건으로 실제로 존재하지 않는 오리지널 영화 아이디어 5개를 만들어줘.

장르:
주제:
시대와 장소:
주인공:
핵심 갈등:
분위기:
예상 관객:

각 아이디어에 한 줄 로그라인, 주인공의 목표, 핵심 사건, 상징물, 주요 색상, 티저 마지막 카피를 적어줘. 기존 유명 영화의 제목, 캐릭터, 로고, 장면과 혼동되지 않게 완전히 새로운 설정으로 작성해줘.`,
    relatedRecipes: ['original-movie-teaser', 'project-original-movie-teaser'],
    tags: ['가상 영화', '오리지널 영화', '포트폴리오'],
    featured: true,
  }),
  makeVideoPrompt({
    id: 'original-film-title',
    title: '오리지널 영화 제목 생성 프롬프트',
    category: '영화 제목',
    description: '가상 영화의 한글·영문 제목과 의미를 만들고 유명 작품과의 혼동 가능성을 점검합니다.',
    whenToUse: '로그라인과 장르가 정해진 뒤 짧고 강한 제목 후보를 만들 때 사용합니다.',
    inputFields: ['로그라인', '장르', '상징물', '분위기', '피할 단어'],
    prompt: `아래 오리지널 영화의 제목 후보를 만들어줘.

로그라인:
장르:
핵심 상징물:
분위기:
피할 단어와 기존 작품:

한글 제목 10개, 영문 제목 10개, 제목의 의미와 발음, 포스터에서의 길이 장단점을 표로 정리해줘. 기존 유명 영화와 혼동될 수 있는 후보는 제외하거나 별도 표시해줘.`,
    relatedRecipes: ['original-movie-teaser'],
    tags: ['영화 제목', '네이밍'],
  }),
  makeVideoPrompt({
    id: 'film-logline',
    title: '가상 영화 로그라인 프롬프트',
    category: '영화 로그라인',
    description: '주인공, 사건, 목표, 방해 요소와 변화가 보이는 한 문장 로그라인을 만듭니다.',
    whenToUse: '영화 아이디어를 티저 한 편의 핵심 문장으로 줄일 때 사용합니다.',
    inputFields: ['주인공', '평범한 상태', '사건', '목표', '방해 요소', '감정'],
    prompt: `아래 영화 아이디어를 한 문장 로그라인 10개로 바꿔줘.

주인공:
평범한 상태:
삶을 바꾸는 사건:
목표:
방해 요소:
핵심 감정:

세계관 설명보다 주인공의 선택과 변화를 중심으로 쓰고 결말은 밝히지 말아줘. 각 로그라인이 티저에서 보여줘야 할 첫 이미지도 함께 제안해줘.`,
    relatedRecipes: ['original-movie-teaser'],
    tags: ['로그라인', '스토리텔링'],
  }),
  makeVideoPrompt({
    id: 'teaser-scene-plan',
    title: '30·45초 영화 티저 장면 구성 프롬프트',
    category: '영화 티저 대본',
    description: '시간, 화면, 카메라, 대사, 효과음, 음악과 전환을 포함한 티저 표를 만듭니다.',
    whenToUse: '가상 영화의 8~12개 티저 컷을 제작하기 전 사용합니다.',
    inputFields: ['로그라인', '티저 길이', '장르', '핵심 대사', '마지막 카피'],
    prompt: `아래 오리지널 영화로 30초와 45초 티저 구성을 각각 만들어줘.

로그라인:
장르와 분위기:
주요 인물:
상징물:
사용할 핵심 대사:
마지막 제목과 카피:

시간, 장면 목적, 화면, 카메라 거리와 움직임, 대사, 효과음, 음악의 강약, 전환을 표로 작성해줘. 줄거리를 전부 설명하지 말고 빠른 몽타주 사이에 정적 장면을 넣어줘.`,
    relatedRecipes: ['original-movie-teaser', 'project-original-movie-teaser'],
    tags: ['영화 티저', '스토리보드', '30초', '45초'],
    difficulty: '중급',
    featured: true,
  }),
  makeVideoPrompt({
    id: 'cinematic-character-sheet',
    title: '시네마틱 캐릭터 시트 프롬프트',
    category: '캐릭터 시트',
    description: '얼굴, 체형, 의상, 소품, 표정과 정면·측면·후면 기준을 만듭니다.',
    whenToUse: 'AI 영화 티저에서 장면 사이 캐릭터 일관성을 유지할 때 사용합니다.',
    inputFields: ['인물 역할', '나이대', '얼굴 특징', '체형', '의상', '소품', '표정'],
    prompt: `아래 오리지널 캐릭터의 일관성 시트를 설계해줘.

이야기 역할:
나이대와 체형:
얼굴과 머리 특징:
대표 의상과 재질:
상징 소품:
기본 성격과 표정:

정면, 측면, 후면, 전신, 얼굴 클로즈업, 기본 표정 6개를 만들 수 있는 프롬프트를 제공하고 모든 장면에 반복할 고정 특징과 장면별로 바꿀 요소를 분리해줘. 실존 인물과 유명 캐릭터는 사용하지 말아줘.`,
    relatedRecipes: ['ai-character-shortform', 'original-movie-teaser'],
    tags: ['캐릭터 시트', '일관성', 'Flow'],
    difficulty: '중급',
  }),
  makeVideoPrompt({
    id: 'movie-title-design',
    title: '오리지널 영화 타이틀 디자인 프롬프트',
    category: '영화 타이틀',
    description: '장르, 글자 형태, 재질, 배경, 색상과 등장 애니메이션을 설계합니다.',
    whenToUse: 'After Effects에서 가상 영화 제목과 마지막 카피를 만들기 전 사용합니다.',
    inputFields: ['영화 제목', '장르', '분위기', '상징물', '재질', '등장 시간'],
    prompt: `아래 오리지널 영화 타이틀의 디자인 방향 5개를 제안해줘.

영화 제목:
장르:
핵심 분위기:
상징물:
원하는 재질:
타이틀 등장 시간:

각 방향에 글자 형태, 자간과 배치, 재질, 배경, 색상, 빛, After Effects 등장 애니메이션, 필요한 효과음을 적어줘. 기존 영화 로고와 지나치게 비슷한 형태는 제외해줘.`,
    relatedRecipes: ['original-movie-teaser'],
    tags: ['After Effects', '타이틀 디자인'],
    difficulty: '중급',
  }),
  makeVideoPrompt({
    id: 'suno-film-score',
    title: 'Suno 영화 티저 음악 프롬프트',
    category: 'Suno 영화 음악',
    tool: 'Suno',
    description: '장르, 감정, 악기, 속도, 시작과 고조, 보컬 여부와 티저 길이를 음악 지시로 정리합니다.',
    whenToUse: '가상 영화 티저와 시네마틱 영상의 감정 곡선을 음악으로 만들 때 사용합니다.',
    inputFields: ['장르', '감정', '악기', '속도', '고조 시점', '보컬 여부', '길이'],
    prompt: `다음 조건의 오리지널 영화 티저 음악을 만들 수 있는 Suno 프롬프트를 작성해줘.

영화 장르:
시작 감정:
마지막 감정:
주요 악기:
속도와 리듬:
고조가 시작되는 시간:
정적 또는 효과음만 남길 시간:
보컬 사용 여부:
전체 길이:

특정 영화 음악가나 기존 곡을 모방하지 말고, 시작·전개·고조·마지막 타이틀 구간의 음악 특징을 시간 순서로 적어줘.`,
    relatedRecipes: ['original-movie-teaser', 'quote-cinematic-shortform'],
    tags: ['Suno', '영화 음악', '사운드 디자인'],
    difficulty: '중급',
    caution: '생성 음악의 상업적 이용 범위와 다운로드 시점의 Suno 이용 조건을 공식 사이트에서 확인합니다.',
    featured: true,
  }),
  ...[
    ['shortform-upload-title', '숏폼 제목', '영상 내용과 일치하는 짧은 제목과 첫 문장을 만듭니다.', '과장 없는 제목 15개, 검색 표현을 포함한 제목 10개, 플랫폼별 길이 차이를 제안해줘.'],
    ['shortform-description', '숏폼 설명글', '영상 요약, 출처, 링크와 한 가지 행동 유도를 설명글로 정리합니다.', '첫 두 줄 요약, 상세 설명, 출처·음원 표기, 링크 안내, 한 가지 CTA 순서로 작성해줘.'],
    ['shortform-hashtags', '숏폼 해시태그', '주제, 대상, 분야와 시리즈를 설명하는 해시태그를 과도하지 않게 고릅니다.', '넓은 주제, 구체 주제, 타깃, 시리즈 태그로 나누고 각 태그를 사용하는 이유를 적어줘.'],
    ['shortform-comment-cta', '댓글 유도', '내용과 관련된 답하기 쉬운 질문으로 댓글 참여를 유도합니다.', '예·아니오형, 경험형, 선택형 질문을 각 5개 만들고 억지 참여 유도 문구는 제외해줘.'],
    ['class-promo-shortform', '강의 홍보', '학습자 고민, 수업 내용, 결과물, 일정과 문의를 연결합니다.', '학습자 고민 → 수업 핵심 → 만들 결과물 → 일정 → 문의 순서의 15초와 30초 대본을 작성해줘.'],
    ['product-promo-shortform', '제품 홍보', '고객 문제, 사용 장면, 확인 가능한 결과와 문의를 연결합니다.', '고객 문제 → 제품 사용 → 결과 → 문의 순서의 15초와 30초 대본을 작성하고 확인되지 않은 효능은 제외해줘.'],
  ].map(([id, label, description, request]) =>
    makeVideoPrompt({
      id,
      title: `${label} 프롬프트`,
      category: label,
      description,
      whenToUse: `완성 영상의 ${label} 내용을 준비할 때 사용합니다.`,
      inputFields: ['영상 주제', '타깃', '핵심 내용', '확인 가능한 근거', '원하는 행동'],
      prompt: `아래 영상 정보를 바탕으로 ${label} 자료를 만들어줘.

영상 주제:
타깃 시청자:
핵심 내용:
영상에서 확인 가능한 근거:
원하는 행동:
피해야 할 표현:

${request}
영상에 없는 내용을 추가하지 말고 한 영상에는 한 가지 행동 유도만 사용해줘.`,
      relatedRecipes: id === 'class-promo-shortform' ? ['class-promo-shortform', 'project-class-promo-reels'] : id === 'product-promo-shortform' ? ['project-shortform-series'] : ['youtube-first-upload'],
      tags: [label, '업로드'],
    }),
  ),
  makeVideoPrompt({
    id: 'shortform-performance-analysis',
    title: '숏폼 성과 분석 프롬프트',
    category: '성과 분석',
    description: '조회, 시청, 저장, 공유, 구독, 클릭과 문의 데이터를 다음 영상의 수정 항목으로 바꿉니다.',
    whenToUse: '같은 시리즈 3~5편의 업로드 결과를 비교할 때 사용합니다.',
    inputFields: ['영상별 주제', '후킹', '길이', '조회 수', '시청 지표', '반응', '전환'],
    prompt: `아래 숏폼 3~5편의 성과를 같은 목적끼리 비교해줘.

각 영상의 주제와 형식:
첫 3초 후킹:
영상 길이:
조회 수:
평균 시청 시간과 평균 시청 비율:
완주율과 반복 시청:
좋아요·댓글·공유·저장:
팔로우·구독 전환:
프로필 방문·링크 클릭·문의:

1. 공통 패턴
2. 초반 이탈 원인 가설
3. 저장·공유가 높은 이유
4. 조회는 높지만 문의가 없는 이유
5. 다음 영상에서 바꿀 한 가지
6. 유지할 한 가지
7. 확인할 추가 데이터

상관관계를 원인으로 단정하지 말고 데이터가 부족한 부분은 표시해줘.`,
    relatedRecipes: ['project-shortform-series'],
    tags: ['성과 분석', '완주율', '저장', '문의 전환'],
    difficulty: '중급',
    featured: true,
  }),
];
