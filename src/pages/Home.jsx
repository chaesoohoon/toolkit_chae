import { ArrowRight, Search } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import DailyKeys from '../components/DailyKeys.jsx';
import HeroCanvas from '../components/HeroCanvas.jsx';
import Chips from '../components/learn/Chips.jsx';
import LessonArt from '../components/learn/LessonArt.jsx';
import LessonCard from '../components/learn/LessonCard.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { agents } from '../data/agents.js';
import { guideJobs } from '../data/aiGuide.js';
import { fixes } from '../data/fixes.js';
import { getLab, labs } from '../data/labs.js';
import { getLesson, lessonFields, lessons, starterLessonIds } from '../data/lessons.js';
import { webProjects } from '../data/vibeGuide.js';
import useLessonProgress, { readLastLesson } from '../hooks/useLessonProgress.js';
import { Who } from './AiGuidePage.jsx';
import { FixAnswer } from './FixPage.jsx';
import { allMakers, MakerCard } from './MakePage.jsx';
import { ProjectCard } from './ProjectsPage.jsx';

const Lab = lazy(() => import('../components/lab/index.jsx'));
const plays = [['mask', '배경 지우기'], ['rescue', '고장 난 화면'], ['ball', '공 튀기기'], ['pen', '하트 다듬기'], ['bleed', '재단하기'], ['layers', '레이어']];
const searches = ['누끼', '자막', '클리핑 마스크', '전자책', '배포'];
const aiPicks = ['stuck', 'character', 'site-draft', 'contest', 'script'];
const openSearch = (query = '') => window.dispatchEvent(new CustomEvent('toolkit:open-search', { detail: query }));

export default function Home() {
  const [field, setField] = useState('처음이라면');
  const [play, setPlay] = useState('mask');
  const { countDone } = useLessonProgress();
  const last = getLesson(readLastLesson());
  const lastDone = last ? countDone(last) : 0;
  const resume = last && lastDone > 0 && lastDone < last.steps.length ? last : null;
  const shown = field === '처음이라면' ? starterLessonIds.map(getLesson) : lessons.filter((lesson) => lesson.field === field);
  const lab = getLab(play);

  return (
    <div className="page-shell home">
      <PageMeta />
      <section className="opening" aria-labelledby="home-title">
        <h1 id="home-title">수업에서 배운 것, 여기서 바로 해 봐요</h1>
        <div className="opening-side">
          <p>채수훈 클래스 수강생을 위한 연습장이에요. 만져 보고, 따라 만들고, 파일로 받아 가요.</p>
          <button type="button" className="hero-search" onClick={() => openSearch()}><Search className="h-5 w-5" aria-hidden="true" /><span>무엇을 찾고 있나요?</span></button>
          <div className="hero-words" aria-label="자주 찾는 말">{searches.map((word) => <button key={word} type="button" onClick={() => openSearch(word)}>{word}</button>)}</div>
        </div>
      </section>

      <section className="playground" aria-label="바로 해 보는 연습">
        <div className="play-tabs" role="group" aria-label="연습 고르기">{plays.map(([id, name]) => <button key={id} type="button" aria-pressed={play === id} onClick={() => setPlay(id)}>{name}</button>)}<Link to="/practice">연습 {labs.length}개 모두</Link></div>
        {play === 'layers' ? <HeroCanvas /> : <Suspense fallback={<div className="lab lab-loading" role="status">연습을 준비하고 있어요.</div>}><Lab key={play} lab={lab} /></Suspense>}
      </section>

      {resume && (
        <Link to={`/class/${resume.id}`} className="resume">
          <LessonArt id={resume.id} />
          <span className="min-w-0 flex-1"><small>하던 실습 이어서 하기</small><strong>{resume.title}</strong><span className="mini-progress" aria-hidden="true"><i style={{ width: `${(lastDone / resume.steps.length) * 100}%` }} /></span><small>{resume.steps.length}단계 중 {lastDone}단계 했어요</small></span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Link>
      )}

      <section className="home-block" aria-labelledby="home-make">
        <div className="home-block-head"><h2 id="home-make">과제할 때 바로 쓰는 도구</h2><p>가입 없이 쓰고 파일로 받아요. 사진은 어디에도 올라가지 않아요.</p></div>
        <div className="maker-grid">{allMakers.map((maker) => <MakerCard key={maker.id} maker={maker} />)}</div>
      </section>

      <section className="home-block" aria-labelledby="home-lessons">
        <div className="home-block-head"><h2 id="home-lessons">무엇을 만들어 볼까요?</h2><Link to="/class">실습 {lessons.length}개 모두 보기</Link></div>
        <Chips label="실습 분야" items={['처음이라면', ...lessonFields]} active={field} onChange={setField} />
        <div className="lesson-grid">{shown.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} done={countDone(lesson)} />)}</div>
      </section>

      <DailyKeys />

      <section className="home-block" aria-labelledby="home-ai">
        <div className="home-block-head"><h2 id="home-ai">클로드와 챗GPT, 이럴 때 이렇게</h2><Link to="/claude-chatgpt">활용법 {guideJobs.length}가지 모두 보기</Link></div>
        <div className="home-guide">
          <ul>{aiPicks.map((id) => guideJobs.find((job) => job.id === id)).map((job) => <li key={job.id}><Link to={`/claude-chatgpt?job=${job.id}`}><Who who={job.who} /><strong>{job.title}</strong><span>{job.get}</span></Link></li>)}</ul>
          <Link to="/ai-agents" className="home-agents"><strong>요즘 나온 AI 비서</strong><span className="agent-names">{agents.map((agent) => <span key={agent.id}><b>{agent.name}</b><i>{agent.free ? '무료로 시작' : '유료'}</i><small>{agent.uses[0]}</small></span>)}</span><span className="home-agents-more">맡겨 볼 말과 조심할 점 보기</span></Link>
        </div>
      </section>

      <section className="home-block home-fix" aria-labelledby="home-fix">
        <div><h2 id="home-fix">지금 막혔다면</h2><p>수업에서 가장 많이 나온 질문이에요. 누르면 확인할 순서가 나와요.</p><Link className="btn-primary" to="/fix">증상 {fixes.length}개에서 찾기</Link></div>
        <div className="fix-list">{fixes.filter((fix) => fix.top).slice(0, 6).map((fix) => <details key={fix.id}><summary><span className="fix-q">{fix.q}</span><span className="fix-program">{fix.program}</span></summary><FixAnswer fix={fix} /></details>)}</div>
      </section>

      <section className="home-block" aria-labelledby="home-web">
        <div className="home-block-head"><h2 id="home-web">AI로 웹을 만들어 봐요</h2><Link to="/vibe-coding">만드는 순서 보기</Link></div>
        <div className="project-grid">{webProjects.slice(0, 3).map((project, index) => <ProjectCard key={project.id} project={project} tone={['tone-lime', 'tone-violet', 'tone-sky'][index]} />)}</div>
      </section>

      <section className="link-row">
        <Link to="/ai-now"><b>AI 최신 정보와 꿀팁</b><span>이름이 바뀐 것, 사라진 것, 새로 나온 것을 모았어요.</span></Link>
        <Link to="/words"><b>쉬운 말 사전</b><span>레이어, 도련, 키프레임을 쉬운 말로 풀었어요.</span></Link>
        <Link to="/library"><b>전체 자료</b><span>도구, 팁, 프롬프트, 작업 레시피를 모아 뒀어요.</span></Link>
        <Link to="/contact"><b>수업과 작업 문의</b><span>강의, 기관 출강, 디자인 작업을 물어보세요.</span></Link>
      </section>
    </div>
  );
}
