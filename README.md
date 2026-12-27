# 채수훈 클래스 툴킷

AI, 그래픽디자인, 영상 제작, 바이브코딩을 수업과 실무 결과물 중심으로 정리한 React 기반 교육 아카이브다. 도구 링크만 모으지 않고 사용 순서, 실수 포인트, 프롬프트, 작업 레시피, 복습 상태와 실제 문의 흐름을 제공한다.

문의: tmxbvlem@gmail.com

## 주요 기능

- 수업 따라 하기: 실습 24개, 단계 체크와 이어서 하기, 한 단계씩 크게 보기, 레이어 패널 그림, 인쇄
- 만져 보기: 브라우저에서 원리를 익히는 연습 11개, 진짜 키보드로 푸는 단축키 연습
- 바로 쓰는 도구: 사진 크기 맞추기, 카드뉴스, 자막(SRT), 색 뽑기, 인쇄 크기 계산
- 실습 단계마다 누를 곳 그림, 교실 화면에 띄우는 수업 화면(타이머 포함)
- 클로드와 챗GPT 활용법 12가지, AI 비서 5개 비교
- 막혔을 때: 증상으로 찾는 해결 카드 38개
- AI 최신 정보와 꿀팁: 공식 안내를 읽고 정리한 변경 소식, 도구별 꿀팁, 부탁하는 법
- 프롬프트 만들기: 빈칸을 채우면 완성되는 부탁 글, 자동 저장
- 단축키와 크기 한 장 표(Windows, Mac), 쉬운 말 사전 65개, 웹 만들기 과제 6개
- AI·그래픽디자인·영상·바이브코딩 분야별 학습
- OBS Studio 48개 복습 카드와 녹화·오디오·문제 해결 레시피
- AI 숏폼, 촬영 없는 영상, 시네마틱 영상, 오리지널 가상 영화 티저, 숏폼 마케팅 과정
- Vrew 12단계, Gemini Notebook 복습 묶음, YouTube 채널·업로드·성과 흐름
- Google AI Studio·GitHub·Vercel·Codex 바이브코딩 경로
- 도구·팁·프롬프트·레시피·사이트·자료실 통합 검색
- Ctrl+K / Cmd+K 검색과 상세 필터
- 브라우저 localStorage 기반 즐겨찾기와 학습 완료
- 입력 검증, 문의 내용 복사, 이메일 복사를 포함한 문의 폼
- React Router 404와 Vercel SPA 새로고침 대응
- 페이지별 제목·설명, Open Graph, robots, 배포 시 sitemap 생성

## 기술 스택

- React 18
- Vite 6
- React Router 6
- Tailwind CSS 3
- Lucide React

## 로컬 실행

Node.js가 설치된 환경에서 프로젝트 루트에서 실행한다.

~~~bash
npm install --package-lock=false
npm run dev
~~~

프로덕션 빌드:

~~~bash
npm run build
npm run preview
~~~

이 저장소는 `pnpm-lock.yaml`도 제공한다. pnpm 사용 시 `pnpm install`, `pnpm run dev`, `pnpm run build`를 같은 방식으로 실행할 수 있다. 데이터 ID와 관련 링크만 먼저 검사하려면 `npm run validate:data` 또는 `pnpm run validate:data`를 사용한다.

## 주요 라우트

- /: 홈
- /class, /class/:id: 수업 따라 하기 목록과 실습
- /fix: 막혔을 때
- /ai-now: AI 최신 정보와 꿀팁
- /prompt-maker: 프롬프트 만들기
- /cheatsheet: 단축키와 크기 표
- /words: 쉬운 말 사전
- /projects, /projects/:id: 웹 만들기 과제
- /library: 전체 자료(예전 첫 화면의 내용)
- /ai: AI 활용
- /graphic: 그래픽디자인
- /video: 영상 제작
- /obs: OBS Studio 화면 녹화·오디오·문제 해결
- /shortform: AI 숏폼 제작 전체 흐름
- /cinematic: 시네마틱 영상과 오리지널 가상 영화 티저
- /shortform-marketing: 숏폼 기획·업로드·성과 분석
- /youtube: 유튜브 채널과 영상·쇼츠 업로드
- /vibe-coding: 바이브코딩
- /tools, /tools/:id: 도구 목록과 상세
- /prompts: 프롬프트
- /recipes, /recipes/:id: 작업 레시피
- /resources: 자료실
- /portfolio: 포트폴리오
- /search: 상세 필터 통합 검색
- /favorites: 즐겨찾기·학습 완료
- /about: 채수훈 소개
- /contact: 문의

기존 /sites, /sources, /tips/:id, /sites/:id 라우트도 유지한다.

## 콘텐츠 추가

운영자가 따라 할 수 있는 자세한 방법은 CONTENT_GUIDE.md에 있다.

- 기본 데이터: src/data
- 수업 실습: src/data/lessonsPhotoshop.js, lessonsIllustrator.js, lessonsOther.js
- 해결 카드: src/data/fixes.js, 사전: src/data/words.js, 단축키와 크기: src/data/cheats.js
- AI 최신 정보: src/data/aiNow.js
- 새 도구 묶음: src/data/toolAdditions.js
- 새 그래픽 팁: src/data/graphicTipAdditions.js
- 새 영상 팁: src/data/videoTipAdditions.js
- OBS 팁: src/data/obsTips.js
- AI 숏폼 팁: src/data/shortformTips.js
- 시네마틱·가상 영화 팁: src/data/cinematicTips.js
- 숏폼 마케팅 팁: src/data/marketingTips.js
- 영상 프롬프트: src/data/videoPromptAdditions.js
- 영상 레시피·수업 프로젝트: src/data/videoProjects.js
- 새 프롬프트: src/data/promptAdditions.js
- 새 레시피: src/data/recipeAdditions.js

ID는 영문 소문자와 하이픈을 사용하고 중복시키지 않는다. 관련 프롬프트·레시피·팁 ID는 실제 존재하는 항목만 연결한다.

## 문의 기능

기본 상태에서는 서버에 저장하거나 전송 성공을 가장하지 않는다.

1. 필수값을 검증한다.
2. 문의 제목과 본문을 정리한다.
3. mailto:tmxbvlem@gmail.com을 열어 사용자의 기본 메일 앱에 내용을 채운다.
4. 사용자가 메일 앱에서 직접 확인하고 전송한다.

이메일 주소 복사, 문의 내용 복사, 직접 이메일 링크, 폼 초기화를 함께 제공한다. 제출 로직은 src/services/contactService.js에 분리되어 있다.

VITE_CONTACT_ENDPOINT를 설정하면 같은 서비스 파일에서 Formspree, Web3Forms 또는 자체 API 방식으로 확장할 수 있다.

## 환경변수

.env.example을 참고한다.

- VITE_CONTACT_ENDPOINT: 선택 사항. 없으면 mailto 사용.
- VITE_SITE_URL: 선택 사항. 로컬 sitemap 생성용 공개 사이트 주소.

실제 API 키, 비밀번호, 토큰은 저장소에 넣지 않는다. Vercel에서는 프로젝트 환경변수로 관리한다.

## Vercel 배포

1. GitHub 저장소를 Vercel 프로젝트에 연결한다.
2. Framework Preset은 Vite, Build Command는 npm run build, Output Directory는 dist를 사용한다.
3. 필요한 경우 환경변수를 등록한다.
4. 배포 후 /obs, /shortform, /cinematic, /shortform-marketing, /youtube, /contact, /tools/vrew와 존재하지 않는 주소를 직접 연다.

vercel.json이 모든 앱 경로를 index.html로 연결하므로 상세 주소 새로고침에서도 React Router가 동작한다. 배포 환경의 공개 URL을 사용해 scripts/generate-sitemap.mjs가 sitemap을 만들고 robots에 연결한다.

## 폴더 구조

~~~text
src/
  components/   공통 UI, 검색, 상태, CTA
  data/         도구·팁·프롬프트·레시피 데이터
  hooks/        localStorage 상태
  pages/        라우트 화면
  services/     문의 제출 로직
public/         파비콘·robots·생성된 sitemap
scripts/        빌드 전 sitemap 생성
~~~

## 유지보수 주의사항

- 기존 콘텐츠와 공개 라우트를 임의로 삭제하지 않는다.
- 도구 가격과 무료 제공량을 확인 없이 숫자로 단정하지 않는다.
- 최근 검토일을 등록일과 구분한다.
- .env와 비밀값을 GitHub에 올리지 않는다.
- 변경 후 데이터 검증과 프로덕션 빌드를 실행하고 1440px, 1024px, 768px, 390px 화면을 확인한다.
- 문의는 서버 API가 설정되지 않으면 mailto 방식이라는 점을 유지한다.

상세 작업 원칙은 AGENTS.md를 따른다.
