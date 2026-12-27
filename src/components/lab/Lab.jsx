import { Check, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import useStoredSet from '../../hooks/useStoredSet.js';

// 연습 화면의 공통 틀. goals는 [글, 했는지] 목록이고 모두 하면 끝난 것으로 적어 둔다.
export function LabShell({ id, goals, message, tone, onReset, learned, children }) {
  const { has, put } = useStoredSet('labs-done');
  const done = goals.every(([, ok]) => ok);
  useEffect(() => { if (done && !has(id)) put(id, true); }, [done, has, id, put]);
  return (
    <div className={`lab ${done ? 'is-done' : ''}`}>
      <ol className="lab-goals" aria-label="할 일">
        {goals.map(([text, ok], index) => <li key={text} className={ok ? 'is-ok' : goals.slice(0, index).every(([, prev]) => prev) ? 'is-now' : ''}><span aria-hidden="true">{ok ? <Check className="h-4 w-4" /> : index + 1}</span>{text}<span className="sr-only">{ok ? ' 했어요' : ''}</span></li>)}
      </ol>
      <div className="lab-foot">
        <p role="status" className={`lab-message ${tone === 'bad' ? 'is-bad' : ''} ${done ? 'is-good' : ''}`}>{done ? <><b>성공했어요.</b> {learned}</> : message}</p>
        <button type="button" className="lab-reset" onClick={onReset}><RotateCcw className="h-4 w-4" />처음부터</button>
      </div>
      {children}
    </div>
  );
}

// 그림 속 물건을 손가락이나 마우스로 끈다. 좌표는 svg의 viewBox 기준으로 바꿔서 준다.
export function useSvgDrag(onMove) {
  const ref = useRef(null);
  const drag = useRef(null);
  const at = useCallback((event) => {
    const svg = ref.current;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return [point.x, point.y];
  }, []);
  const start = (what) => (event) => {
    event.preventDefault();
    event.currentTarget.focus?.({ preventScroll: true });
    ref.current.setPointerCapture(event.pointerId);
    drag.current = { what, last: at(event) };
  };
  // 아이폰 사파리는 svg 안쪽의 touch-action을 놓칠 때가 있어, 끄는 동안 화면이 같이 움직이지 않게 직접 막는다.
  useEffect(() => {
    const svg = ref.current;
    const stay = (event) => { if (drag.current) event.preventDefault(); };
    svg.addEventListener('touchmove', stay, { passive: false });
    return () => svg.removeEventListener('touchmove', stay);
  }, []);
  const props = {
    ref,
    onPointerMove: (event) => {
      if (!drag.current) return;
      const now = at(event);
      const { what, last } = drag.current;
      drag.current.last = now;
      onMove(what, { x: now[0], y: now[1], dx: now[0] - last[0], dy: now[1] - last[1] });
    },
    onPointerUp: () => { drag.current = null; },
    onPointerCancel: () => { drag.current = null; },
  };
  return [props, start];
}

export const arrowMove = (move, step = 6) => (event) => {
  const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (!by) return;
  event.preventDefault();
  move(...by);
};

// 휴대폰에는 Alt나 Shift가 없어서 켜 두는 단추로 대신한다. PC에서는 진짜 키도 먹는다.
export function useHoldKey(key) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const down = (event) => { if (event.key === key) { if (key === 'Alt') event.preventDefault(); setOn(true); } };
    const up = (event) => { if (event.key === key) setOn(false); };
    const off = () => setOn(false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', off);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', off); };
  }, [key]);
  return [on, setOn];
}

export function HoldKey({ name, on, onChange }) {
  return <button type="button" className="hold-key" aria-pressed={on} onClick={() => onChange(!on)}><kbd>{name}</kbd>{on ? '누르고 있어요' : '누르기'}</button>;
}

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, unit = '%', disabled }) {
  return <label className="lab-slider"><span>{label}<b>{value}{unit}</b></span><input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(event) => onChange(Number(event.target.value))} /></label>;
}

// 연습용 풍경. 여러 연습에서 같은 사진처럼 쓴다.
export function Scenery({ x = 0, y = 0, w = 300, h = 220, id = 's', road = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 300} ${h / 220})`}>
      <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7FBBDD" /><stop offset=".72" stopColor="#F6E3BC" /></linearGradient><clipPath id={`${id}-box`}><path d="M0 0H300V220H0Z" /></clipPath></defs>
      <g clipPath={`url(#${id}-box)`}>
        <path fill={`url(#${id}-sky)`} d="M0 0H300V220H0Z" /><circle cx="214" cy="66" r="22" fill="#FFF6D6" />
        <path d="M-10 150 62 74l38 42 34-30 76 66 40-32 70 60v60H-10Z" fill="#7FA79B" /><path d="M62 74l38 42-20-4-14 12-12-20ZM134 86l30 26-20-2-12 10-10-22Z" fill="#EFF4EC" opacity=".8" />
        <path d="M-10 172c50-22 96-14 150 2s110 4 170-14v70H-10Z" fill="#47705E" /><path d="M-10 196c70-18 130-6 190 4s90 2 130-8v40H-10Z" fill="#2E5145" />
        {road && <path d="M132 222c22-14 50-16 40-28s-34-10-24-20" fill="none" stroke="#F0E3BF" strokeWidth="6" strokeLinecap="round" />}
      </g>
    </g>
  );
}
