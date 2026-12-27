// 만져 보기: 프로그램 없이 브라우저에서 원리를 손으로 익히는 연습.
// lessons: 이 연습이 도움이 되는 실습. step을 적으면 그 단계에 바로 가기가 붙는다(0부터 센다).
export const labs = [
  { id: 'rescue', title: '고장 난 화면 구조대', program: '포토샵', minutes: 3, summary: '브러시가 안 칠해지고, 그림이 사라졌어요. 원인을 눌러 직접 고쳐 봐요.', learn: '안 먹힐 때 레이어, 선택영역, 도구 순서로 보는 습관', keywords: ['안 돼요', '안 칠해져요', '선택영역', '초보'], lessons: [['ps-first-day', 4]] },
  { id: 'clipping', title: '클리핑 마스크로 사진 가두기', program: '포토샵', minutes: 2, summary: '레이어 순서를 바꾸고, 경계를 눌러 사진을 틀 안에 넣어요.', learn: '아래가 틀, 위가 내용이라는 규칙', keywords: ['클리핑', '도형 안에 사진', '레이어 순서'], lessons: [['ps-insta-poster', 4], ['ps-double-exposure', 5]] },
  { id: 'mask', title: '레이어 마스크로 배경 가리기', program: '포토샵', minutes: 2, summary: '검정으로 가리고 흰색으로 되살려요. 회색은 반만 보여요.', learn: '지우개와 달리 언제든 되돌릴 수 있다는 것', keywords: ['누끼', '마스크', '배경 지우기', '브러시'], lessons: [['ps-double-exposure', 6], ['ps-text-reflection', 4]] },
  { id: 'fill', title: '칠과 불투명도의 차이', program: '포토샵', minutes: 1, summary: '슬라이더 두 개로 투명한 물방울을 만들어요.', learn: '칠은 색만, 불투명도는 효과까지 투명하게 한다는 것', keywords: ['물방울', '투명', '레이어 스타일'], lessons: [['ps-water-drop', 2]] },
  { id: 'blend', title: '검은 배경, 흰 배경 없애기', program: '포토샵', minutes: 1, summary: '혼합 모드만 바꿔 불꽃과 손글씨를 사진에 얹어요.', learn: '스크린은 검정이, 곱하기는 흰색이 사라진다는 것', keywords: ['혼합 모드', '스크린', '곱하기', '합성'], lessons: [['ps-double-exposure', 6]] },
  { id: 'pen', title: '펜 손잡이로 하트 다듬기', program: '일러스트', minutes: 3, summary: '점과 손잡이를 끌어 점선에 맞춰요. 맞은 정도가 바로 나와요.', learn: '손잡이의 방향은 휘는 쪽, 길이는 휘는 정도', keywords: ['펜 도구', '곡선', '고정점', '패스'], lessons: [['ai-heart-anchor', 2]] },
  { id: 'pathfinder', title: '패스파인더로 태극 만들기', program: '일러스트', minutes: 2, summary: '나누고, 들어가고, 골라서 합쳐요. 이 순서만 지키면 돼요.', learn: '나누기와 합치기, 격리 모드', keywords: ['나누기', '합치기', '태극', '격리 모드'], lessons: [['ai-taegeuk', 4]] },
  { id: 'pixel', title: '픽셀 그림 그리고 저장하기', program: '일러스트', minutes: 5, summary: '칸을 채워 내 캐릭터를 만들고 PNG로 받아요.', learn: '분할선 수와 칸 수의 관계', keywords: ['픽셀아트', '격자', '라이브 페인트'], lessons: [['ai-pixel-art', 1]] },
  { id: 'ball', title: '공이 살아나는 속도 그래프', program: '애프터이펙트', minutes: 2, summary: '단추와 슬라이더를 바꾸면 공이 바로 따라 움직여요.', learn: '바닥에 F9를 넣으면 안 되는 이유', keywords: ['F9', '키프레임', '속도 그래프', '이징'], lessons: [['ae-bouncing-ball', 4], ['ae-bouncing-ball', 5]] },
  { id: 'bleed', title: '재단기로 직접 잘라 보기', program: '인쇄', minutes: 2, summary: '사진과 제목을 놓고 재단하면 흰 줄이 남는지 바로 보여요.', learn: '도련은 밖으로 늘리고, 글자는 안쪽에 두는 이유', keywords: ['도련', '재단선', '여백', '부크크', '인쇄'], lessons: [['ai-calendar', 2], ['id-bookk-publish', 3]] },
  { id: 'reflow', title: '전자책 두 방식 비교하기', program: '인디자인', minutes: 1, summary: '글자를 키우면 두 책이 다르게 움직여요.', learn: '리플로우와 고정 레이아웃 고르는 법', keywords: ['EPUB', '리플로우', '고정 레이아웃', '전자책'], lessons: [['id-epub-export', 0]] },
];
export const getLab = (id) => labs.find((lab) => lab.id === id);
export const labsForStep = (lessonId, step) => labs.filter((lab) => lab.lessons.some(([id, at]) => id === lessonId && at === step));
export const labsForLesson = (lessonId) => labs.filter((lab) => lab.lessons.some(([id]) => id === lessonId));

// 바로 쓰는 도구: 파일이 나오는 것들. 고른 파일은 브라우저 밖으로 나가지 않는다.
export const makers = [
  { id: 'photo-size', title: '사진 크기 맞추기', out: 'JPG, PNG', summary: '인스타, 쇼츠, 유튜브 크기로 잘라요. 여러 장도 한 번에 돼요.', keywords: ['크기 조절', '자르기', '썸네일', '인스타 크기', '리사이즈', '1080'] },
  { id: 'card-news', title: '카드뉴스 만들기', out: 'PNG 여러 장', summary: '글을 붙여넣으면 장마다 나눠서 그림으로 만들어요.', keywords: ['카드뉴스', '캐러셀', '인스타', '1080x1350'] },
  { id: 'subtitle', title: '자막 파일 만들기', out: 'SRT', summary: '목소리를 들으며 탁탁 누르면 프리미어에 넣을 자막이 돼요.', keywords: ['SRT', '자막', '싱크', '클로바더빙', '프리미어'] },
  { id: 'palette', title: '사진에서 색 뽑기', out: '색 코드', summary: '대표색 여섯 개와 글자가 잘 읽히는 색을 알려줘요.', keywords: ['색 추출', '팔레트', 'HEX', '배색', '컬러'] },
  { id: 'print-size', title: '인쇄 크기 계산하기', out: '화소와 mm', summary: '이 사진을 어디까지 크게 뽑아도 되는지, 책등은 몇 mm인지 나와요.', keywords: ['300dpi', '해상도', '화소', '책등', '도련', 'A4 픽셀'] },
];
export const getMaker = (id) => makers.find((maker) => maker.id === id);
