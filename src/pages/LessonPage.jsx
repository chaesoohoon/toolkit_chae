import { ArrowLeft, ArrowRight, Check, Maximize2, MonitorPlay, Printer, RotateCcw, Rows3 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import { forOS, Keys, macNote, OsToggle, useOS } from '../components/learn/Keys.jsx';
import LessonArt from '../components/learn/LessonArt.jsx';
import LabArt from '../components/lab/LabArt.jsx';
import ClassStage from '../components/learn/ClassStage.jsx';
import LessonCard from '../components/learn/LessonCard.jsx';
import ScreenMap from '../components/learn/ScreenMap.jsx';
import { KeyframeStrip, LayerPanel, MenuPath, SpeedCurve } from '../components/learn/StepVisuals.jsx';
import PageMeta from '../components/PageMeta.jsx';
import StatusActions from '../components/StatusActions.jsx';
import { aiTips } from '../data/aiTips.js';
import { keyMeaning } from '../data/cheats.js';
import { fixes } from '../data/fixes.js';
import { graphicTips } from '../data/graphicTips.js';
import { labsForLesson, labsForStep } from '../data/labs.js';
import { getLesson, lessons } from '../data/lessons.js';
import { layersAt, spotsFor } from '../data/stepSpots.js';
import { videoTips } from '../data/videoTips.js';
import useLessonProgress from '../hooks/useLessonProgress.js';
import NotFoundPage from './NotFoundPage.jsx';

function Step({ step, layers, lessonId, program, index, done, onDone, os }) {
  const spots = spotsFor(lessonId, index);
  const tryIt = labsForStep(lessonId, index);
  const hasVisual = step.layers || step.timeline || step.curve || spots.some((spot) => spot.kind !== 'canvas');
  return (
    <article id={`step-${index + 1}`} className={`step ${done ? 'is-done' : ''}`}>
      <div className="step-top">
        <span className="step-no" aria-hidden="true">{done ? <Check className="h-5 w-5" /> : index + 1}</span>
        <h2><span className="sr-only">{index + 1}단계. </span>{forOS(step.t, os)}</h2>
      </div>
      <div className={hasVisual ? 'step-body has-visual' : 'step-body'}>
        <div className="step-text">
          <ul className="step-do">{step.do.map((line) => <li key={line}>{forOS(line, os)}</li>)}</ul>
          {step.menu && <MenuPath path={step.menu} />}
          {step.keys && <p className="step-keys"><span className="sr-only">단축키 </span>{step.keys.map((combo) => { const what = keyMeaning(program, combo); return <span key={combo} className="key-with-what"><Keys combo={combo} os={os} />{what && <span className="key-what">{what}</span>}</span>; })}</p>}
          {step.code && <div className="step-code"><code>{step.code}</code><CopyButton text={step.code} label="복사" className="btn-outline" /></div>}
          {step.prompt && <div className="step-prompt"><p>이렇게 부탁해요</p><pre>{step.prompt}</pre><CopyButton text={step.prompt} className="btn-outline" /></div>}
          {step.why && <p className="step-why"><b>왜 하나요?</b> {forOS(step.why, os)}</p>}
          {step.stuck && <p className="step-stuck"><b>안 되면</b> {forOS(step.stuck, os)}</p>}
          {tryIt.map((lab) => <Link key={lab.id} to={`/practice/${lab.id}`} className="try-it"><LabArt id={lab.id} /><span><small>여기서 먼저 만져 보기, {lab.minutes}분</small><b>{lab.title}</b></span></Link>)}
        </div>
        {hasVisual && <div className="step-visual">
          <ScreenMap program={program} spots={spots} layers={layers} os={os} frames={step.timeline?.length} />
          {step.layers && <LayerPanel layers={step.layers} />}
          {step.timeline && <KeyframeStrip points={step.timeline} />}
          {step.curve && <SpeedCurve />}
        </div>}
        <label className="step-check"><input type="checkbox" checked={done} onChange={(event) => onDone(event.target.checked)} /><span>{done ? '이 단계를 했어요' : '했으면 체크해요'}</span></label>
      </div>
    </article>
  );
}

function LessonView({ lesson }) {
  const { isDone, countDone, setDone, reset } = useLessonProgress();
  const [os, setOs] = useOS();
  const total = lesson.steps.length;
  const done = countDone(lesson);
  const firstOpen = lesson.steps.findIndex((_, index) => !isDone(lesson.id, index));
  const [single, setSingle] = useState(false);
  const [cur, setCur] = useState(0);
  const [stage, setStage] = useState(false);
  const tryFirst = labsForLesson(lesson.id);
  const stepsRef = useRef(null);
  const more = [...aiTips, ...graphicTips, ...videoTips].filter((tip) => lesson.more?.includes(tip.id));
  const related = fixes.filter((fix) => fix.lesson === lesson.id);
  const same = lessons.filter((item) => item.field === lesson.field);
  const position = lessons.findIndex((item) => item.id === lesson.id);
  const next = same[same.findIndex((item) => item.id === lesson.id) + 1] || lessons[(position + 1) % lessons.length];

  const stuckAt = single ? cur : Math.max(0, firstOpen);
  const askText = `${lesson.program}에서 "${lesson.title}" 실습을 하고 있어.\n${stuckAt + 1}단계 "${lesson.steps[stuckAt].t}"에서 막혔어.\n해야 할 일은 이거야: ${lesson.steps[stuckAt].do.join(' ')}\n첨부한 화면을 보고, 내가 확인할 것을 눌러야 할 메뉴 이름과 함께 순서대로 3개만 알려줘. 나는 왕초보야.`;

  const go = (index) => {
    setCur(index);
    stepsRef.current?.scrollIntoView({ block: 'start' });
  };
  const openSingle = () => {
    setSingle(true);
    go(firstOpen === -1 ? 0 : firstOpen);
  };

  useEffect(() => {
    if (!single) return undefined;
    const onKey = (event) => {
      if (stage || event.target.closest('input, textarea, button, a')) return;
      if (event.key === 'ArrowRight') setCur((value) => Math.min(total - 1, value + 1));
      if (event.key === 'ArrowLeft') setCur((value) => Math.max(0, value - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [single, total, stage]);

  const shown = single ? [cur] : lesson.steps.map((_, index) => index);

  return (
    <div className="page-shell lesson-page">
      <PageMeta title={lesson.title} description={lesson.summary} />
      <Link to={`/class?field=${encodeURIComponent(lesson.field)}`} className="back-link"><ArrowLeft className="h-4 w-4" />{lesson.field} 실습 목록</Link>
      <header className="lesson-head">
        <div className="lesson-head-text">
          <h1>{lesson.title}</h1>
          <p className="lesson-summary">{lesson.summary}</p>
          <dl className="lesson-facts">
            <div><dt>만드는 것</dt><dd>{lesson.result}</dd></div>
            <div><dt>난이도와 시간</dt><dd>{lesson.level}, {lesson.minutes}분쯤</dd></div>
            <div><dt>준비물</dt><dd>{lesson.ready.join(', ')}</dd></div>
          </dl>
        </div>
        <LessonArt id={lesson.id} />
      </header>
      {tryFirst.length > 0 && <div className="try-row">{tryFirst.map((lab) => <Link key={lab.id} to={`/practice/${lab.id}`} className="try-it"><LabArt id={lab.id} /><span><small>프로그램을 켜기 전에 {lab.minutes}분만</small><b>{lab.title}</b></span></Link>)}</div>}
      {lesson.note && <p className="lesson-note">{lesson.note}</p>}

      <div className="lesson-bar" ref={stepsRef}>
        <div className="lesson-bar-progress"><span>{total}단계 중 <b>{done}</b>단계 했어요</span><span className="mini-progress" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span></div>
        <OsToggle os={os} onChange={setOs} />
        <button type="button" className="btn-state" onClick={single ? () => setSingle(false) : openSingle}>{single ? <><Rows3 className="h-4 w-4" />전체 보기</> : <><Maximize2 className="h-4 w-4" />한 단계씩 보기</>}</button>
        <button type="button" className="btn-state print-hide-mobile" onClick={() => setStage(true)}><MonitorPlay className="h-4 w-4" />수업 화면</button>
        <button type="button" className="btn-state print-hide-mobile" onClick={() => window.print()}><Printer className="h-4 w-4" />인쇄</button>
      </div>

      {stage && <ClassStage lesson={lesson} os={os} start={single ? cur : Math.max(0, firstOpen)} onClose={() => setStage(false)} />}
      {os === 'mac' && <p className="mac-note">{macNote}</p>}

      <div className={single ? 'lesson-steps is-single' : 'lesson-steps'}>
        {!single && (
          <nav className="step-nav" aria-label="단계 바로 가기">
            <ol>{lesson.steps.map((step, index) => (
              <li key={step.t}><a href={`#step-${index + 1}`} onClick={(event) => { event.preventDefault(); document.getElementById(`step-${index + 1}`)?.scrollIntoView({ block: 'start' }); }} className={isDone(lesson.id, index) ? 'is-done' : index === firstOpen ? 'is-next' : ''}><span aria-hidden="true">{isDone(lesson.id, index) ? <Check className="h-3.5 w-3.5" /> : index + 1}</span>{step.t}</a></li>
            ))}</ol>
          </nav>
        )}
        <div className="min-w-0">
          {lesson.steps.some((_, i) => spotsFor(lesson.id, i).length > 0) && <p className="screen-note">"누를 곳" 그림은 자리를 알려 주는 간단한 그림이에요. 버전에 따라 조금 다를 수 있어요.</p>}
          {shown.map((index) => <Step key={index} lessonId={lesson.id} program={lesson.program} step={lesson.steps[index]} layers={layersAt(lesson, index)} index={index} os={os} done={isDone(lesson.id, index)} onDone={(on) => setDone(lesson.id, index, on)} />)}
          {single && (
            <div className="single-nav">
              <button type="button" className="btn-outline" disabled={cur === 0} onClick={() => go(cur - 1)}><ArrowLeft className="h-4 w-4" />이전</button>
              <span>{cur + 1} / {total}</span>
              {cur < total - 1
                ? <button type="button" className="btn-primary" onClick={() => { setDone(lesson.id, cur, true); go(cur + 1); }}>했어요, 다음 <ArrowRight className="h-4 w-4" /></button>
                : <button type="button" className="btn-primary" onClick={() => { setDone(lesson.id, cur, true); setSingle(false); window.setTimeout(() => document.getElementById('lesson-end')?.scrollIntoView({ block: 'start' }), 0); }}>마쳤어요 <Check className="h-4 w-4" /></button>}
            </div>
          )}
        </div>
      </div>

      <section id="lesson-end" className={`lesson-end ${done === total ? 'is-complete' : ''}`}>
        <h2>{done === total ? '다 만들었어요. 마지막으로 이것만 봐요' : '다 만들었으면 이것을 확인해요'}</h2>
        <ul>{lesson.check.map((item) => <li key={item}><Check className="h-5 w-5" aria-hidden="true" />{item}</li>)}</ul>
        <div className="lesson-end-actions">
          <StatusActions contentKey={`수업 따라 하기:${lesson.id}`} compact />
          {done > 0 && <button type="button" className="btn-state" onClick={() => reset(lesson.id)}><RotateCcw className="h-4 w-4" />체크 지우고 처음부터</button>}
        </div>
      </section>

      <section className="ask-box">
        <h2>그래도 막히면 이렇게 물어봐요</h2>
        <p>화면을 캡처해서 이 글과 함께 챗GPT나 클로드에 붙여요. 카톡 창과 이름은 가려요.</p>
        <pre>{askText}</pre>
        <CopyButton text={askText} label="질문 복사" className="btn-outline" />
      </section>

      {(related.length > 0 || more.length > 0) && (
        <section className="lesson-more">
          {related.length > 0 && <div><h2>이 실습에서 자주 막히는 곳</h2><ul>{related.map((fix) => <li key={fix.id}><Link to={`/fix?id=${fix.id}`}>{fix.q}</Link></li>)}</ul></div>}
          {more.length > 0 && <div><h2>더 알아보기</h2><ul>{more.map((tip) => <li key={tip.id}><Link to={`/tips/${tip.id}`}>{tip.title}</Link></li>)}</ul></div>}
        </section>
      )}
      {next && <section className="lesson-next"><h2>다음에 해 볼 실습</h2><div className="lesson-grid"><LessonCard lesson={next} done={countDone(next)} /></div></section>}
      <p className="print-only print-mark">채수훈 클래스 툴킷</p>
    </div>
  );
}

export default function LessonPage() {
  const { id } = useParams();
  const lesson = getLesson(id);
  if (!lesson) return <NotFoundPage />;
  return <LessonView key={id} lesson={lesson} />;
}
