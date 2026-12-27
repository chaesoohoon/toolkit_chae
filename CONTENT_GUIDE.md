# 콘텐츠 추가 가이드

이 문서는 개발자가 아니어도 새 도구, 팁, 프롬프트, 레시피, 사이트 정보를 준비할 수 있도록 작성한 운영 안내다.

## 먼저 결정할 것

1. 무엇을 추가할지 고른다: 도구, 팁, 프롬프트, 작업 레시피, 사이트, 자료실.
2. 수강생이 언제 이 내용을 찾을지 한 문장으로 적는다.
3. 최종 결과물이 무엇인지 적는다.
4. 공식 사이트와 최근 검토 월을 확인한다.
5. 비슷한 제목과 ID가 이미 있는지 검색한다.

## ID 작성법

- 영문 소문자와 하이픈만 사용한다.
- 제목을 짧게 요약한다.
- 예: vrew-auto-caption, youtube-first-upload, vibe-error-request.
- 한 번 공개한 ID는 주소가 되므로 바꾸지 않는다.

## 도구 추가

많은 새 도구는 src/data/toolAdditions.js에 추가한다. 기존 객체 하나를 복제하고 아래 항목을 모두 바꾼다.

- id: 중복 없는 영문 ID
- name, icon, category
- difficulty: 초급/중급/고급
- pricing: 정확한 숫자 대신 무료/유료 등 범위
- url: 공식 사이트
- summary: 한 줄 소개
- useCase: 어떤 때 사용하는가
- coreFeatures: 핵심 기능
- usageSteps: 기본 사용 순서
- classExamples: 수업 활용 예시
- studentMistakes: 학생들이 자주 하는 실수
- hotTip: 강사 팁
- relatedPrompts, relatedRecipes: 실제 존재하는 ID
- reviewedAt: 2026.07 형식
- featured, popular

도구 카테고리는 다음 중 하나만 사용한다.

- AI 글쓰기·기획
- AI 검색·자료정리
- AI 이미지 생성
- AI 영상 생성
- 영상 편집
- AI 음성·더빙
- AI 음악·오디오
- 발표·문서
- 디자인 보조
- 바이브코딩·웹 제작
- 무료 보조 도구

## 팁 추가

- AI 팁: src/data/aiTips.js
- 그래픽 팁 묶음: src/data/graphicTipAdditions.js
- 영상 팁 묶음: src/data/videoTipAdditions.js
- OBS 팁: src/data/obsTips.js
- AI 숏폼 팁: src/data/shortformTips.js
- 시네마틱·가상 영화 팁: src/data/cinematicTips.js
- 숏폼 마케팅 팁: src/data/marketingTips.js

팁 제목은 기능명만 쓰지 말고 행동이 보이게 쓴다. 예: 자동 자막보다 Vrew 자동 자막 생성.

필수 내용은 사용 시점, 준비물, 핵심 개념, 3~7개 단계, 자주 막히는 부분, 해결법, 실수, 강사 팁, 관련 프롬프트·레시피, 최근 검토일이다.

새 영상 팁은 가능하면 src/data/videoTipFactory.js의 createVideoTip을 사용한다. `program`, `category`, `tags`, `projectType`, `shootingFree` 값을 정확히 넣으면 통합 검색의 프로그램·프로젝트형·촬영 없이 제작 필터에 자동 반영된다.

## 프롬프트 추가

일반 프롬프트는 src/data/promptAdditions.js, 영상 과정 프롬프트는 src/data/videoPromptAdditions.js에 추가한다.

- 어떤 상황에서 쓰는지 먼저 설명한다.
- 결과 형식, 대상, 분량, 톤, 금지 조건을 포함한다.
- 사용자가 채울 위치는 [영상 내용], [아이디어]처럼 표시한다.
- 개인정보와 비밀키 입력을 요구하지 않는다.
- 관련 도구나 레시피가 참조하는 ID와 일치해야 한다.

## 작업 레시피 추가

일반 레시피는 src/data/recipeAdditions.js, 영상 레시피와 수업 프로젝트는 src/data/videoProjects.js에 추가한다.

- 제목은 최종 결과물 중심으로 작성한다.
- tools에는 실제 사용하는 순서대로 도구를 적는다.
- steps는 처음 준비부터 최종 검토·출력까지 포함한다.
- checklist에는 모바일, 저작권, 파일 형식, 오타 등 제출 전 항목을 넣는다.
- blockers와 solutions는 같은 순서로 대응되게 작성한다.
- relatedTips와 relatedPrompts는 실제 ID만 사용한다.

## 사이트 정보 추가

src/data/sites.js의 기존 항목을 복제한다.

- 공식 주소인지 확인한다.
- 새 창으로 열리는 외부 링크임을 고려한다.
- 무료라고 단정하기 전 현재 제공 범위를 확인한다.
- 라이선스, 상업적 이용, 출처 표기 조건을 주의사항에 적는다.

## 최근 검토일

등록일과 최근 검토일은 다르다. 기능을 다시 확인한 달을 YYYY.MM 형식으로 적는다. 모든 항목에 같은 날짜를 일괄 입력하지 않는다.

## 추가 후 확인

1. 이름과 영문 이름으로 검색되는지 확인한다.
2. 카드와 상세 화면의 문구가 일치하는지 확인한다.
3. 관련 프롬프트·레시피 링크가 열리는지 확인한다.
4. 390px 모바일에서 긴 제목과 단계가 잘리지 않는지 확인한다.
5. npm run validate:data로 중복 ID와 관련 링크를 확인한다.
6. npm run build를 실행한다.
7. 외부 도구의 최신 기능과 요금은 공식 사이트에서 다시 확인한다.

## 수업 따라 하기 추가하기

src/data/lessonsPhotoshop.js 같은 파일에 아래 모양으로 한 덩어리를 넣는다.

```js
{
  id: 'ps-my-lesson', program: 'Photoshop', field: '포토샵', order: 8,
  title: '실습 이름', result: '다 만들면 생기는 것', minutes: 20, level: '왕초보',
  summary: '무엇을 왜 하는지 두 문장',
  ready: ['준비물'],
  steps: [
    { t: '사진을 열어요', do: ['행동 하나', '행동 둘'], menu: ['파일', '열기'], keys: ['Ctrl+O'],
      layers: [{ n: '레이어 1', on: true }, { n: '배경' }], why: '하는 까닭', stuck: '안 될 때 볼 것' },
  ],
  check: ['다 됐는지 확인할 것'],
  more: ['관련 팁 id'],
}
```

- layers는 위에 있는 레이어부터 적는다. on은 지금 고른 레이어, clip은 클리핑, mask는 마스크, off는 눈을 끈 레이어, lock은 잠긴 레이어다.
- keys의 단축키 뜻은 src/data/cheats.js의 표에서 자동으로 붙는다. 표에 없으면 extraMeaning에 적는다.
- 영상 실습은 timeline에 { f: '15', v: '바닥', ease: true }처럼 키프레임을 적는다.
- 저장한 뒤 npm run validate:data로 빠진 칸이 없는지 확인한다.

## 해결 카드, 사전, 단축키 추가하기

- 해결 카드는 src/data/fixes.js. q에는 수강생이 실제로 하는 말을, a에는 확인할 순서를 세 개까지 적는다. top: true면 첫 화면에도 나온다.
- 사전은 src/data/words.js, 단축키와 크기 표는 src/data/cheats.js에 있다.

