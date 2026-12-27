// 한 장 표. 단축키는 Windows 기준으로 적고 화면에서 Mac 표기로 바꾼다.
export const shortcutSheets = [
  { id: 'starter', name: '먼저 외울 10개', groups: [
    { title: '어디서나', rows: [['한/영', '단축키가 안 먹으면 먼저 눌러 봐요'], ['Ctrl+Z', '되돌리기'], ['Ctrl+S', '저장'], ['V', '선택, 이동 도구로 돌아오기'], ['Space+드래그', '화면 옮기기 (포토샵, 일러스트)']] },
    { title: '포토샵과 일러스트', rows: [['Ctrl+J', '포토샵: 레이어 복사'], ['Ctrl+T', '포토샵: 크기와 각도 바꾸기'], ['Ctrl+D', '포토샵: 선택 풀기, 일러스트: 방금 한 변형 반복'], ['Alt+드래그', '일러스트: 복사하며 옮기기'], ['Ctrl+G', '묶기']] },
  ] },
  { id: 'photoshop', name: '포토샵', groups: [
    { title: '가장 많이 써요', rows: [['V', '이동 도구'], ['Ctrl+J', '레이어 복사'], ['Ctrl+T', '자유 변형 (글자 입력 중에는 문자 패널)'], ['Ctrl+D', '선택 풀기'], ['Ctrl+Z', '되돌리기'], ['Ctrl+S', '저장']] },
    { title: '화면', rows: [['Space+드래그', '화면 옮기기'], ['Ctrl+Space+드래그', '크게, 작게'], ['Ctrl+0', '화면에 맞추기'], ['Tab', '패널 숨기고 보이기'], ['F', '화면 모드 바꾸기'], ['Ctrl+H', '안내선과 점선 숨기기'], ['Ctrl+R', '눈금자']] },
    { title: '선택', rows: [['M', '사각형 선택 윤곽 도구'], ['L', '올가미 도구'], ['W', '개체 선택, 자동 선택 도구'], ['Shift+드래그', '선택 더하기'], ['Alt+드래그', '선택 빼기'], ['Ctrl+Shift+I', '선택 뒤집기']] },
    { title: '레이어', rows: [['Ctrl+Shift+N', '새 레이어'], ['Ctrl+G', '그룹 만들기'], ['Ctrl+Shift+G', '그룹 풀기'], ['Ctrl+E', '합치기'], ['Ctrl+Alt+G', '클리핑 마스크'], ['Ctrl+]', '한 칸 위로'], ['Ctrl+[', '한 칸 아래로']] },
    { title: '칠과 글자', rows: [['B', '브러시'], ['[ 와 ]', '브러시 작게, 크게'], ['X', '앞 색과 뒤 색 바꾸기'], ['D', '검정과 흰색으로'], ['Alt+Delete', '앞 색으로 채우기'], ['Alt+←/→', '자간'], ['Alt+↑/↓', '행간'], ['Ctrl+Enter', '글자 입력 끝내기'], ['Ctrl+U', '색조/채도']] },
  ] },
  { id: 'illustrator', name: '일러스트', groups: [
    { title: '가장 많이 써요', rows: [['V', '선택 도구'], ['A', '직접 선택 도구'], ['P', '펜 도구'], ['Ctrl+Z', '되돌리기'], ['Ctrl+D', '방금 한 변형 반복'], ['Ctrl+S', '저장']] },
    { title: '도형과 도구', rows: [['M', '사각형'], ['L', '원'], ['I', '스포이드'], ['K', '라이브 페인트 통'], ['Shift+C', '고정점 도구'], ['Shift+O', '대지 도구']] },
    { title: '옮기고 복사하기', rows: [['Alt+드래그', '복사하며 옮기기'], ['Shift+드래그', '똑바로 옮기기, 비율 지키기'], ['Ctrl+C', '복사'], ['Ctrl+F', '같은 자리 앞에 붙이기'], ['Ctrl+B', '같은 자리 뒤에 붙이기']] },
    { title: '순서와 묶음', rows: [['Ctrl+]', '앞으로'], ['Ctrl+[', '뒤로'], ['Ctrl+Shift+]', '맨 앞으로'], ['Ctrl+Shift+[', '맨 뒤로'], ['Ctrl+G', '그룹'], ['Ctrl+Shift+G', '그룹 풀기'], ['Ctrl+2', '잠그기'], ['Ctrl+Alt+2', '모두 잠금 풀기']] },
    { title: '보기와 마무리', rows: [['Ctrl+Y', '윤곽선만 보기'], ['Ctrl+U', '스마트 가이드'], ['Ctrl+5', '안내선 만들기'], ['Ctrl+T', '문자 패널'], ['Ctrl+Shift+O', '글자 윤곽선 만들기'], ['Ctrl+Shift+F9', '패스파인더 패널']] },
  ] },
  { id: 'indesign', name: '인디자인', groups: [
    { title: '가장 많이 써요', rows: [['V', '선택 도구'], ['T', '문자 도구'], ['Ctrl+D', '그림 가져오기'], ['Ctrl+Z', '되돌리기'], ['Ctrl+S', '저장'], ['W', '안내선 없이 미리보기 (글자 입력 중이 아닐 때)']] },
    { title: '프레임과 그림', rows: [['F', '사각형 프레임 도구'], ['Ctrl+Alt+Shift+C', '프레임에 꽉 채우기'], ['Ctrl+Alt+Shift+E', '비율 지켜 맞추기'], ['Ctrl+Shift+드래그', '프레임과 그림 함께 크기 바꾸기']] },
    { title: '글과 쪽', rows: [['F11', '단락 스타일 패널'], ['Shift+F11', '문자 스타일 패널'], ['F12', '페이지 패널'], ['Ctrl+J', '쪽 번호로 이동'], ['Ctrl+Alt+Shift+N', '현재 쪽 번호 넣기'], ['Ctrl+E', '내보내기']] },
  ] },
  { id: 'premiere', name: '프리미어', groups: [
    { title: '가장 많이 써요', rows: [['Space', '재생, 멈춤'], ['Ctrl+I', '불러오기'], ['Ctrl+K', '재생 막대 자리에서 자르기'], ['Shift+Delete', '지우고 빈칸 당기기'], ['Ctrl+Z', '되돌리기'], ['Ctrl+S', '저장']] },
    { title: '타임라인', rows: [['V', '선택 도구'], ['C', '자르기 도구'], ['+ 와 -', '타임라인 확대, 축소'], ['\\', '전체 보기'], ['I 와 O', '시작점, 끝점 표시'], ['←/→', '한 프레임씩'], ['Ctrl+M', '내보내기']] },
  ] },
  { id: 'aftereffects', name: '애프터이펙트', groups: [
    { title: '속성 열기', rows: [['P', '위치'], ['S', '비율'], ['R', '회전'], ['T', '불투명도'], ['A', '기준점'], ['U', '키프레임 있는 것만 보기']] },
    { title: '움직임', rows: [['F9', '부드럽게 (Easy Ease)'], ['Shift+F3', '그래프 편집기'], ['Alt+스톱워치 클릭', '표현식 넣기'], ['Ctrl+Alt+Home', '기준점을 그림 가운데로'], ['Ctrl+Home', '레이어를 화면 가운데로'], ['B 와 N', '작업 구간 시작, 끝'], ['Space', '재생']] },
  ] },
];

export const sizeSheets = [
  { title: '화면에 올릴 때', note: '색은 RGB. 화면용은 ppi가 아니라 픽셀 수를 맞춰요.', rows: [
    ['인스타그램 세로 게시물', '1080 x 1350 px', '4:5. 프로필 목록에서는 가장자리가 잘려 보일 수 있어 글자는 가운데에'], ['인스타그램 정사각형', '1080 x 1080 px', '1:1'], ['릴스, 쇼츠, 스토리', '1080 x 1920 px', '9:16. 위아래는 버튼에 가려질 수 있어요'], ['유튜브 영상', '1920 x 1080 px', '16:9'], ['유튜브 썸네일', '1280 x 720 px', '16:9'], ['발표자료 와이드', '1920 x 1080 px', '16:9'],
  ] },
  { title: '종이에 찍을 때', note: '도련은 보통 사방 3mm예요. 인쇄소마다 다르니 받은 규격이 먼저예요.', rows: [
    ['A4', '210 x 297 mm', '300ppi로 2480 x 3508 px'], ['A3', '297 x 420 mm', '300ppi로 3508 x 4961 px'], ['A5', '148 x 210 mm', '300ppi로 1748 x 2480 px'], ['B5', '182 x 257 mm', '국내에서 많이 쓰는 JIS 규격'], ['명함', '90 x 50 mm', '인쇄소에 따라 86 x 52 mm도 써요'], ['엽서', '100 x 148 mm', '인쇄소 규격 확인'],
  ] },
  { title: '파일 형식 고르기', note: '원본과 내보낸 파일은 늘 따로 둬요.', rows: [
    ['JPG', '사진, 게시물', '용량이 작아요. 투명은 안 돼요'], ['PNG', '투명 배경, 로고', '글자와 선이 깨끗해요'], ['PDF', '인쇄, 제출', '한 쪽씩인지 확인해요'], ['SVG', '웹용 로고, 아이콘', '키워도 깨지지 않아요'], ['PSD, AI, INDD', '작업 원본', '꼭 보관해요'], ['MP4 (H.264)', '영상 올리기', '대부분의 앱에서 열려요'], ['EPUB', '전자책', '휴대폰에서 열어 확인해요'],
  ] },
];

// 실습 단계의 단축키 옆에 붙이는 짧은 뜻. 표에 있으면 표의 뜻을 쓰고, 없는 것만 여기에 적는다.
const programSheet = { Photoshop: 'photoshop', Illustrator: 'illustrator', InDesign: 'indesign', 'Premiere Pro': 'premiere', 'After Effects': 'aftereffects' };
const extraMeaning = {
  Photoshop: { U: '사각형 도구', T: '문자 도구', G: '그레이디언트 도구', 'Ctrl+모서리 드래그': '그 모서리만 움직이기', 'Alt+경계 클릭': '클리핑 마스크' },
  Illustrator: { '+': '점 더하기 도구', '-': '점 빼기 도구', O: '반사 도구', S: '크기 조절 도구', '\\': '선 도구', N: '연필 도구', 'Alt+클릭': '잠깐 스포이드로', 'Alt+Shift+드래그': '똑바로 복사하기', 'Ctrl+R': '눈금자' },
  '디자인 실무': { 'Ctrl+Shift+O': '윤곽선 만들기' },
};
const commonMeaning = { 'Ctrl+O': '파일 열기', 'Ctrl+N': '새 문서', 'Ctrl+C': '복사', 'Ctrl+V': '붙여넣기', 'Ctrl+X': '잘라내기', 'Ctrl+A': '모두 고르기', Delete: '지우기', Enter: '끝내기', Esc: '밖으로 나오기' };

export function keyMeaning(program, combo) {
  const own = extraMeaning[program]?.[combo] || commonMeaning[combo];
  if (own) return own;
  const sheet = shortcutSheets.find((item) => item.id === programSheet[program]);
  const row = sheet?.groups.flatMap((group) => group.rows).find(([key]) => key === combo);
  return row ? row[1].replace(/ \(.*\)$/, '') : '';
}
