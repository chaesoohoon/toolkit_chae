import { Download, Eraser, FlipHorizontal2, Grid3x3, Undo2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { canvasBlob, saveBlob } from '../../lib/files.js';
import { LabShell } from './Lab.jsx';

const inks = ['#222620', '#FFFFFF', '#E5483F', '#F2857D', '#F7B733', '#C9F451', '#4E9A51', '#4BA3DB', '#2F4E9E', '#8D6FD1', '#8B5A3C', '#F3D5B5'];
const KEY = 'toolkit-pixel';
const samples = {
  꽃: { n: 16, rows: ['................', '......22........', '.....2442.......', '..222444222.....', '.24424444244....', '.24442442444....', '..222444222.....', '.24442442444....', '.24424444244....', '..222.66.222....', '......6.........', '..66..6..66.....', '..666.6.666.....', '...66666.6......', '.....66.........', '................'] },
};
function load() { try { const saved = JSON.parse(window.localStorage.getItem(KEY)); if (saved?.cells?.length === saved.n * saved.n) return saved; } catch { /* 처음부터 그린다 */ } return { n: 16, cells: Array(256).fill('') }; }

export default function PixelLab({ learned }) {
  const [grid, setGrid] = useState(load);
  const [lines, setLines] = useState(String(grid.n - 1));
  const [ink, setInk] = useState(inks[2]);
  const [erase, setErase] = useState(false);
  const [mirror, setMirror] = useState(true);
  const [showLines, setShowLines] = useState(true);
  const [made, setMade] = useState(false);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('좌우 대칭을 켜 두면 얼굴 그리기가 쉬워요. 칸을 누르거나 쭉 끌어요.');
  const down = useRef(false);
  const past = useRef([]);
  const { n, cells } = grid;
  // 지우거나 바꾸기 전 모습을 남겨 두고 되돌린다.
  const keep = () => { past.current = [...past.current.slice(-30), grid]; };
  const undo = () => { const last = past.current.pop(); if (!last) { setMessage('더 되돌릴 것이 없어요.'); return; } setGrid(last); setLines(String(last.n - 1)); };
  const painted = cells.filter(Boolean).length;

  useEffect(() => { try { window.localStorage.setItem(KEY, JSON.stringify(grid)); } catch { /* 이번 화면에서만 */ } }, [grid]);

  const paint = (index) => setGrid((now) => {
    const next = [...now.cells];
    const color = erase ? '' : ink;
    const x = index % now.n;
    const y = Math.floor(index / now.n);
    next[index] = color;
    if (mirror) next[y * now.n + (now.n - 1 - x)] = color;
    return { ...now, cells: next };
  });
  const cellAt = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.floor(((event.clientX - box.left) / box.width) * n);
    const y = Math.floor(((event.clientY - box.top) / box.height) * n);
    return x >= 0 && y >= 0 && x < n && y < n ? y * n + x : -1;
  };
  const at = (event) => { const index = cellAt(event); if (index >= 0) paint(index); };
  const remake = () => {
    const count = Math.max(3, Math.min(49, Math.round(Number(lines)) || 0));
    if (count + 1 === n) { setMade(true); setMessage(`분할선 ${count}개라서 칸이 ${n}개예요. 이대로 그려요.`); return; }
    keep();
    setGrid({ n: count + 1, cells: Array((count + 1) ** 2).fill('') });
    setLines(String(count)); setMade(true);
    setMessage(`분할선 ${count}개를 넣으니 칸이 ${count + 1}개가 됐어요. 선보다 칸이 하나 더 많아요.`);
  };
  const save = async () => {
    const unit = Math.max(1, Math.floor(1200 / n));
    const canvas = document.createElement('canvas');
    canvas.width = unit * n; canvas.height = unit * n;
    const ctx = canvas.getContext('2d');
    cells.forEach((color, i) => { if (color) { ctx.fillStyle = color; ctx.fillRect((i % n) * unit, Math.floor(i / n) * unit, unit, unit); } });
    await saveBlob(await canvasBlob(canvas), '픽셀그림.png');
    setSaved(true); setMessage('배경이 투명한 PNG로 저장했어요.');
  };

  return (
    <LabShell id="pixel" goals={[['분할선 수로 칸 만들기', made], ['칸 20개 넘게 칠하기', painted >= 20], ['PNG로 저장하기', saved]]} message={message} learned={learned} onReset={() => { keep(); setGrid({ n: 16, cells: Array(256).fill('') }); setLines('15'); setMade(false); setSaved(false); }}>
      <div className="app-window">
        <div className="app-canvas is-paper">
          <svg viewBox={`0 0 ${n * 10} ${n * 10}`} className="pixel-board" role="img" aria-label={`${n}칸 모눈종이`} onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); down.current = true; keep(); at(event); }} onPointerMove={(event) => { if (down.current) at(event); }} onPointerUp={() => { down.current = false; }} onPointerCancel={() => { down.current = false; }}>
            <defs><pattern id="px-check" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0h10v10H0z" fill="#fff" /><path d="M0 0h5v5H0zM5 5h5v5H5z" fill="#F1F2EC" /></pattern></defs>
            <rect width={n * 10} height={n * 10} fill="url(#px-check)" />
            {cells.map((color, i) => color && <rect key={i} x={(i % n) * 10} y={Math.floor(i / n) * 10} width="10.1" height="10.1" fill={color} />)}
            {showLines && <path d={Array.from({ length: n - 1 }, (_, i) => `M${(i + 1) * 10} 0V${n * 10}M0 ${(i + 1) * 10}H${n * 10}`).join('')} stroke="#9aa190" strokeWidth={n / 40} />}
          </svg>
        </div>
        <div className="app-side">
          <form className="line-form" onSubmit={(event) => { event.preventDefault(); remake(); }}><label>분할선 수<input type="number" min="3" max="49" value={lines} onChange={(event) => setLines(event.target.value)} /></label><button type="submit">모눈 만들기</button></form>
          <div className="ink-grid" role="group" aria-label="색">{inks.map((color) => <button key={color} type="button" style={{ background: color }} aria-label={`색 ${color}`} aria-pressed={!erase && ink === color} onClick={() => { setInk(color); setErase(false); }} />)}</div>
          <div className="app-buttons">
            <button type="button" onClick={undo}><Undo2 className="h-4 w-4" />되돌리기</button>
            <button type="button" aria-pressed={erase} onClick={() => setErase(!erase)}><Eraser className="h-4 w-4" />지우개</button>
            <button type="button" aria-pressed={mirror} onClick={() => setMirror(!mirror)}><FlipHorizontal2 className="h-4 w-4" />좌우 대칭</button>
            <button type="button" aria-pressed={showLines} onClick={() => setShowLines(!showLines)}><Grid3x3 className="h-4 w-4" />격자선</button>
            <button type="button" onClick={() => { const map = { 2: '#F2857D', 4: '#F7B733', 6: '#4E9A51' }; const { n: size, rows } = samples['꽃']; keep(); setGrid({ n: size, cells: rows.join('').split('').map((c) => map[c] || '') }); setLines(String(size - 1)); }}>보기 그림</button>
          </div>
          <button type="button" className="app-wide-button" onClick={save} disabled={!painted}><Download className="h-5 w-5" />PNG로 저장</button>
        </div>
      </div>
    </LabShell>
  );
}
