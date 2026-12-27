import { ArrowLeft, ArrowRight, Maximize2, Pause, Play, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { keyMeaning } from '../../data/cheats.js';
import { layersAt, spotsFor } from '../../data/stepSpots.js';
import { forOS, Keys } from './Keys.jsx';
import ScreenMap from './ScreenMap.jsx';
import { KeyframeStrip, LayerPanel, MenuPath, SpeedCurve } from './StepVisuals.jsx';

// 수업 화면: 빔 프로젝터에 띄우는 큰 화면. 화살표로 넘기고, 각자 해 볼 시간을 잰다.
export default function ClassStage({ lesson, os, start, onClose }) {
  const [cur, setCur] = useState(start);
  const [left, setLeft] = useState(300);
  const [set, setSet] = useState(300);
  const [run, setRun] = useState(false);
  const box = useRef(null);
  const step = lesson.steps[cur];
  const last = lesson.steps.length - 1;
  const go = useCallback((by) => setCur((value) => Math.max(0, Math.min(last, value + by))), [last]);

  useEffect(() => {
    const back = document.activeElement;
    box.current.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen(); back?.focus?.(); };
  }, []);
  useEffect(() => {
    const key = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const items = [...box.current.querySelectorAll('button:not(:disabled)')];
        const edge = event.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge || document.activeElement === box.current) { event.preventDefault(); (event.shiftKey ? items[items.length - 1] : items[0]).focus(); }
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); go(1); }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, onClose]);
  useEffect(() => {
    if (!run) return undefined;
    const end = Date.now() + left * 1000;
    const timer = window.setInterval(() => { const rest = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(rest); if (!rest) setRun(false); }, 250);
    return () => window.clearInterval(timer);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (seconds) => { setSet(seconds); setLeft(seconds); setRun(false); };
  const full = () => { if (document.fullscreenElement) document.exitFullscreen(); else box.current.requestFullscreen?.().catch(() => {}); };
  const spots = spotsFor(lesson.id, cur);
  return (
    <div className="stage" ref={box} tabIndex="-1" role="dialog" aria-modal="true" aria-label={`${lesson.title} 수업 화면`}>
      <header><p><b>{lesson.title}</b><span>채수훈 클래스</span></p>
        <div className={`stage-timer ${left === 0 ? 'is-over' : ''}`}><output>{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</output><button type="button" onClick={() => { if (!left) setLeft(set); setRun(!run); }} aria-label={run ? '타이머 멈추기' : '타이머 시작'}>{run ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>{[180, 300, 600].map((s) => <button key={s} type="button" aria-pressed={set === s} onClick={() => pick(s)}>{s / 60}분</button>)}</div>
        <button type="button" onClick={full}><Maximize2 className="h-5 w-5" /><span>전체 화면</span></button><button type="button" onClick={onClose}><X className="h-5 w-5" /><span>닫기</span></button></header>
      <div className="stage-body" key={cur}>
        <div className="stage-text">
          <p className="stage-no">{cur + 1}<small>/ {last + 1}</small></p>
          <h2>{forOS(step.t, os)}</h2>
          <ul>{step.do.map((line) => <li key={line}>{forOS(line, os)}</li>)}</ul>
          {step.menu && <MenuPath path={step.menu} />}
          {step.keys && <p className="step-keys">{step.keys.map((combo) => <span key={combo} className="key-with-what"><Keys combo={combo} os={os} />{keyMeaning(lesson.program, combo) && <span className="key-what">{keyMeaning(lesson.program, combo)}</span>}</span>)}</p>}
          {step.code && <p className="stage-code">{step.code}</p>}
          {step.stuck && <p className="step-stuck"><b>안 되면</b> {forOS(step.stuck, os)}</p>}
        </div>
        <div className="stage-visual"><ScreenMap program={lesson.program} spots={spots} layers={layersAt(lesson, cur)} os={os} frames={step.timeline?.length} />{step.layers && <LayerPanel layers={step.layers} />}{step.timeline && <KeyframeStrip points={step.timeline} />}{step.curve && <SpeedCurve />}{!spots.some((spot) => spot.kind !== 'canvas') && !step.layers && step.why && <p className="stage-why"><b>왜 하나요?</b>{forOS(step.why, os)}</p>}</div>
      </div>
      <footer><button type="button" onClick={() => go(-1)} disabled={cur === 0}><ArrowLeft className="h-6 w-6" />이전</button><ol aria-hidden="true">{lesson.steps.map((item, i) => <li key={item.t} className={i === cur ? 'is-now' : i < cur ? 'is-past' : ''} />)}</ol><button type="button" onClick={() => go(1)} disabled={cur === last}>다음<ArrowRight className="h-6 w-6" /></button></footer>
    </div>
  );
}
