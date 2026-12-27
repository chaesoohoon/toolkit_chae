// 실습 단계마다 누를 곳. 순서대로 1, 2, 3 번호가 붙는다. 이름은 단계 설명에 쓴 말을 그대로 쓴다.
// menu:A>B>C 위쪽 메뉴, tool:이름 왼쪽 도구, opt:이름 위쪽 옵션 막대, panel:이름@자리 오른쪽 패널(0은 첫 줄, 0/1은 첫 줄과 둘째 줄 사이, 나머지 이름은 ScreenMap.jsx의 spotBox), canvas:할 일 그림 위, time:할 일 타임라인
const spots = {
  'ps-first-day': ['menu:파일>열기|panel:사진 고르고 Ctrl+J@1', null, 'tool:사각형 선택 윤곽 도구|canvas:끌어서 점선|menu:이미지>조정>색조/채도', null, 'panel:밝은 줄이 맞나?@0|canvas:점선이 남았나?|tool:지금 켜진 도구'],
  'ps-insta-poster': [null, 'tool:사각형 도구|canvas:끌어서 틀|opt:획 없음', null, 'panel:틀 레이어 고르기@1|canvas:Ctrl+V로 붙이기', 'panel:이 경계를 Alt+클릭@0/1', 'tool:문자 도구|canvas:클릭하고 입력', 'menu:파일>내보내기>내보내기 형식'],
  'ps-double-exposure': [null, null, 'canvas:빈 곳 선택|menu:편집>내용 인식 채우기', 'tool:개체 선택 도구|canvas:인물을 끌어 잡기', null, 'panel:인물 고르고 붙이기@1|panel:이 경계를 Alt+클릭@0/1', 'panel:혼합 모드@blend|panel:마스크 버튼@mask|tool:브러시 도구', 'tool:문자 도구|menu:파일>내보내기>내보내기 형식'],
  'ps-text-reflection': ['tool:문자 도구|canvas:클릭하고 입력', 'panel:복사한 글자@1|canvas:오른쪽 클릭, 세로로 뒤집기', 'panel:오른쪽 클릭, 모양으로 변환@1', null, 'panel:마스크 버튼@mask|tool:그레이디언트 도구|canvas:아래에서 위로 끌기', 'panel:불투명도@opacity'],
  'ps-manual-shadow': ['panel:물건 고르고 Ctrl+J@1', 'menu:이미지>조정>색조/채도', 'panel:물건 아래로 내리기@1|canvas:위쪽 점을 Ctrl+끌기|opt:뒤틀기', 'menu:필터>흐림 효과>가우시안 흐림 효과', 'canvas:닿는 곳 확대해 보기|panel:마스크 버튼@mask'],
  'ps-water-drop': ['panel:새 레이어@new|tool:브러시 도구|canvas:동그란 물방울', 'panel:이름 옆을 더블클릭@0', 'panel:칠 0%@fill', 'panel:다시 더블클릭@0'],
  'ps-gtq-frame': ['panel:배경 고르고 Ctrl+J@1', 'panel:액자 레이어 고르기@0|tool:사각형 선택 윤곽 도구|canvas:눈금자 보고 끌기', 'menu:선택>수정>매끄럽게', null, 'panel:새 레이어@new|menu:편집>획', 'panel:액자 고르기@1|menu:필터>필터 갤러리', 'menu:파일>다른 이름으로 저장'],
  'ai-first-house': [null, 'tool:사각형 도구|canvas:끌어서 벽|panel:칠 색@fillcolor', 'tool:선택 도구|canvas:도형 클릭', 'tool:다각형 도구|canvas:한 번 클릭, 면의 수 3', null, null, null, 'tool:대지 도구|menu:파일>내보내기>내보내기 형식'],
  'ai-heart-anchor': ['tool:펜 도구|canvas:점 5개에서 6개', 'tool:직접 선택 도구|canvas:점 하나 클릭', 'tool:고정점 도구|canvas:위쪽 점을 끌기', 'tool:고정점 도구|canvas:아래 점을 클릭', 'tool:고정점 추가 도구|canvas:당길 곳 클릭', 'tool:반사 도구|canvas:가운데 선 Alt+클릭|panel:합치기@unite'],
  'ai-taegeuk': ['tool:원형 도구|canvas:한 번 클릭, 100mm', 'tool:크기 조절 도구 더블클릭', 'canvas:작은 원 둘 놓기|panel:정렬@align', 'tool:선 도구|canvas:Shift로 길게', 'canvas:모두 고르기|panel:나누기@divide', null, 'canvas:Shift로 조각 셋|panel:합치기@unite', 'panel:칠 색@fillcolor'],
  'ai-pixel-art': ['menu:윈도우>레이어|panel:자물쇠@lock1', 'tool:선 도구 길게 누르기|canvas:한 번 클릭, 분할선 49', 'tool:라이브 페인트 통 도구|panel:색 고르기@fillcolor|canvas:칸 클릭', null, 'menu:오브젝트>확장', 'panel:획 없음@stroke'],
  'ai-handdrawn': ['menu:효과>왜곡과 변형>거칠게 하기', 'menu:윈도우>모양|panel:효과 이름 누르기@appearance', 'menu:오브젝트>모양 확장|tool:직접 선택 도구'],
  'ai-calligraphy-card': [null, 'canvas:사진 고르기|panel:이미지 추적@trace', null, 'tool:직접 선택 도구|canvas:점 옮기기', 'tool:칼 도구|canvas:붙은 곳 자르기', 'tool:대지 도구|canvas:새 대지 끌기', 'menu:파일>내보내기>내보내기 형식'],
  'id-bookk-publish': [null, null, 'menu:창>출력>프리플라이트', 'menu:파일>내보내기', null, null, null, null],
  'id-epub-export': [null, 'canvas:제목 고르기|panel:단락 스타일@paragraph', null, 'menu:레이아웃>목차 스타일', 'menu:파일>내보내기', null, null],
  'pr-quote-shorts': [null, null, null, 'menu:파일>새로 만들기>시퀀스', 'time:목소리를 먼저 놓기@voice', 'time:그림 클립 고르기@clip|panel:비율 조정@scale', 'time:음악은 아래 트랙@music|time:노란 볼륨 선 내리기@volume', 'time:자막 놓기@caption|menu:파일>내보내기'],
  'ae-bouncing-ball': ['tool:타원 도구|canvas:Shift+끌기', 'time:레이어 고르고 P@layer|time:스톱워치@watch', 'time:15프레임으로@f15|canvas:공을 바닥까지|time:30프레임에 붙이기@f30', 'time:스톱워치 Alt+클릭@watch', 'time:양쪽 끝만 고르고 F9@ends', 'time:그래프 편집기@graph', null],
};
export const spotsFor = (id, index) => (spots[id]?.[index] || '').split('|').filter(Boolean).map((part) => { const cut = part.indexOf(':'); const kind = part.slice(0, cut); const [text, at] = part.slice(cut + 1).split('@'); return { kind, text, at, path: kind === 'menu' ? text.split('>') : [text] }; });
export const spotLessonIds = Object.keys(spots);
export const spotLengths = Object.fromEntries(Object.entries(spots).map(([id, list]) => [id, list.length]));
// 이 단계에 레이어 그림이 없으면 바로 앞 단계의 모습을 쓴다.
export const layersAt = (lesson, index) => { for (let i = index; i >= 0; i -= 1) if (lesson.steps[i].layers) return lesson.steps[i].layers; return null; };
