import { Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LabShell, Slider } from './Lab.jsx';

// 0은 꼭대기, 1은 바닥. 앞 절반(0~15프레임)의 위치를 식으로 두고 뒤 절반은 거꾸로 되감는다.
const modes = {
  linear: { name: '그대로', pos: (u) => u, say: '속도가 늘 같아요. 기계처럼 딱딱해 보여요.' },
  top: { name: '위만 F9', pos: (u) => 2 * u * u - u ** 3, say: '꼭대기에서 잠깐 머물러요. 바닥에서는 멈추지 않고 튕겨요. 여기서 속도를 더 올려 볼까요?' },
  all: { name: '바닥까지 F9', pos: (u) => 3 * u * u - 2 * u ** 3, say: '바닥에서도 속도가 0이 돼요. 튀지 않고 바닥에 살포시 앉아 버려요.' },
  peak: { name: '뾰족한 산', pos: (u, n) => u ** n, say: '위에서 천천히, 바닥에서 가장 빨라요. 이것이 무게예요.' },
};
const TOP = 46;
const FLOOR = 262;

export default function BallLab({ learned }) {
  const [mode, setMode] = useState('linear');
  const [power, setPower] = useState(10);
  const [seen, setSeen] = useState([]);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [phase, setPhase] = useState(0.18);
  const last = useRef(0);
  const n = power / 10;
  const f = useMemo(() => (u) => modes[mode].pos(u, n), [mode, n]);
  const height = (p) => f(p <= 0.5 ? p * 2 : 2 - p * 2);

  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    last.current = 0;
    const tick = (time) => {
      const passed = last.current ? Math.min(60, time - last.current) : 0;
      last.current = time;
      setPhase((value) => (value + passed / 1250) % 1);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const choose = (id) => { setMode(id); setSeen((now) => (now.includes(id) ? now : [...now, id])); if (id === 'peak' && power < 15) setPower(15); };
  const speed = (p) => { const e = 0.004; const a = Math.max(0, p - e); const b = Math.min(1, p + e); return (Math.abs(height(b) - height(a)) / (b - a)) / 2; };
  const graph = Array.from({ length: 101 }, (_, i) => { const p = i / 100; const near = Math.abs(p - 0.5) < 0.004 ? 0.494 : p; return `${20 + p * 280},${118 - Math.min(3.6, speed(near)) * 28}`; }).join(' ');
  const y = TOP + (FLOOR - TOP) * height(phase);
  const dots = Array.from({ length: 16 }, (_, i) => TOP + (FLOOR - TOP) * f(i / 15));
  const goals = [['바닥까지 F9를 넣어 보고 왜 어색한지 보기', seen.includes('all')], ['뾰족한 산으로 바꿔 바닥에서 2배 이상 빠르게', mode === 'peak' && n >= 2 && seen.includes('all')]];

  return (
    <LabShell id="ball" goals={goals} message={modes[mode].say} tone={mode === 'all' ? 'bad' : ''} learned={learned} onReset={() => { setMode('linear'); setPower(10); setSeen([]); }}>
      <div className="app-window is-wide">
        <div className="app-canvas is-dark">
          <svg viewBox="0 0 380 300" role="img" aria-label="튀는 공">
            <path d="M0 288H380" stroke="#C9F451" strokeWidth="4" />
            <g fill="none" stroke="#7F8A78" strokeWidth="1.5">{dots.map((dot, i) => <circle key={i} cx="58" cy={dot} r="10" opacity={0.35 + i * 0.035} />)}</g>
            <text x="58" y="26" textAnchor="middle" fill="#cfd4c7" fontSize="12">프레임마다 위치</text>
            <ellipse cx="220" cy="288" rx={20 + height(phase) * 18} ry="5" fill="#000" opacity={0.2 + height(phase) * 0.45} />
            <circle cx="220" cy={y} r="24" fill="#F2857D" /><ellipse cx="212" cy={y - 9} rx="6" ry="4" fill="#fff" opacity=".7" />
          </svg>
          <button type="button" className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? '멈추기' : '재생하기'}>{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
        </div>
        <div className="app-side">
          <p className="app-side-title">키프레임</p>
          <div className="mode-list" role="group" aria-label="키프레임 방식">{Object.entries(modes).map(([id, item]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => choose(id)}>{item.name}</button>)}</div>
          <figure className="speed-graph">
            <figcaption>속도 그래프</figcaption>
            <svg viewBox="0 0 320 146" role="img" aria-label="가로는 시간, 세로는 빠르기">
              <path d="M20 118H300M20 20V118" stroke="#6c7466" fill="none" />
              <path d={`M${20 + phase * 280} 14V118`} stroke="#F2857D" strokeWidth="2" />
              <polyline points={graph} fill="none" stroke="#C9F451" strokeWidth="3" strokeLinejoin="round" />
              <g fill="#dfe3d8" fontSize="12"><text x="20" y="138">0</text><text x="160" y="138" textAnchor="middle">15 바닥</text><text x="300" y="138" textAnchor="end">30</text></g>
            </svg>
          </figure>
          <Slider label="바닥에서 얼마나 빠르게" value={mode === 'peak' ? n : 1} min={1} max={3.5} step={0.1} unit="배" disabled={mode !== 'peak'} onChange={(value) => setPower(Math.round(value * 10))} />
        </div>
      </div>
      <p className="lab-note">진짜 공은 튈 때마다 낮아져요. 여기서는 loopOut처럼 같은 높이로 끝없이 반복해요.</p>
    </LabShell>
  );
}
