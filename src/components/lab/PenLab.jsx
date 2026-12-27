import { FlipHorizontal2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { arrowMove, LabShell, useSvgDrag } from './Lab.jsx';

// 오른쪽 반쪽만 다듬고 왼쪽은 반사로 만든다. a: 위 가운데, b: 오른쪽, c: 아래
const goal = { a: [200, 120], ao: [222, 62], b: [336, 132], bi: [330, 52], bo: [341, 196], c: [200, 316], ci: [246, 262] };
const rough = { a: [200, 120], ao: [246, 128], b: [306, 168], bi: [306, 130], bo: [306, 206], c: [200, 316], ci: [262, 316] };
const mirror = ([x, y]) => [400 - x, y];
const half = (p) => `M${p.a} C${p.ao} ${p.bi} ${p.b} C${p.bo} ${p.ci} ${p.c}`;
const whole = (r, l) => `M${r.a} C${r.ao} ${r.bi} ${r.b} C${r.bo} ${r.ci} ${r.c} C${mirror(l.ci)} ${mirror(l.bo)} ${mirror(l.b)} C${mirror(l.bi)} ${mirror(l.ao)} ${mirror(l.a)}Z`;
const cubic = (p0, p1, p2, p3, t) => [0, 1].map((i) => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i]);
const samples = (p) => Array.from({ length: 41 }, (_, i) => { const t = i / 20; return t <= 1 ? cubic(p.a, p.ao, p.bi, p.b, t) : cubic(p.b, p.bo, p.ci, p.c, t - 1); });
const goalLine = samples(goal);
function match(p) {
  const line = samples(p);
  const off = line.reduce((sum, [x, y]) => sum + Math.min(...goalLine.map(([gx, gy]) => Math.hypot(gx - x, gy - y))), 0) / line.length;
  const back = goalLine.reduce((sum, [x, y]) => sum + Math.min(...line.map(([gx, gy]) => Math.hypot(gx - x, gy - y))), 0) / line.length;
  return Math.max(0, Math.min(100, Math.round(103 - (off + back) * 1.5)));
}
const names = { b: '오른쪽 점', ao: '위쪽 손잡이', bi: '오른쪽 위 손잡이', bo: '오른쪽 아래 손잡이', ci: '아래쪽 손잡이' };

export default function PenLab({ learned }) {
  const [right, setRight] = useState(rough);
  const [left, setLeft] = useState(rough);
  const [touched, setTouched] = useState('');
  const [flipped, setFlipped] = useState(false);
  const score = useMemo(() => match(right), [right]);

  const move = (id, { dx, dy }) => {
    setTouched(id); setFlipped(false);
    setRight((now) => {
      const add = ([x, y]) => [Math.max(204, Math.min(392, x + dx)), Math.max(12, Math.min(350, y + dy))];
      const next = { ...now, [id]: add(now[id]) };
      if (id === 'b') { next.bi = add(now.bi); next.bo = add(now.bo); }
      // 매끄러운 점은 한쪽 손잡이를 돌리면 반대쪽도 일직선으로 따라 돈다.
      if (id === 'bi' || id === 'bo') {
        const other = id === 'bi' ? 'bo' : 'bi';
        const [bx, by] = now.b;
        const length = Math.hypot(now[other][0] - bx, now[other][1] - by);
        const angle = Math.atan2(next[id][1] - by, next[id][0] - bx) + Math.PI;
        next[other] = [bx + Math.cos(angle) * length, by + Math.sin(angle) * length];
      }
      return next;
    });
  };
  const [svg, start] = useSvgDrag(move);
  const message = !touched ? '연두색 동그라미(손잡이)를 끌어 점선에 맞춰요. 방향은 휘는 쪽, 길이는 휘는 정도예요.'
    : touched === 'b' ? '점을 옮기면 손잡이도 함께 따라와요. 점선의 가장 오른쪽에 놓아요.'
      : touched === 'bi' || touched === 'bo' ? '이 점은 매끄러운 점이라 양쪽 손잡이가 일직선으로 같이 움직여요. 그래서 부드러워요.'
        : '이 점은 뾰족한 점이라 손잡이가 한쪽씩 따로 움직여요.';
  const line = ([x1, y1], [x2, y2]) => <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#5F48A0" strokeWidth="1.5" />;

  return (
    <LabShell id="pen" goals={[['오른쪽 반쪽을 90% 이상 맞추기', score >= 90], ['반사해서 왼쪽 만들기', score >= 90 && flipped]]} message={message} learned={learned} onReset={() => { setRight(rough); setLeft(rough); setTouched(''); setFlipped(false); }}>
      <div className="app-window">
        <div className="app-canvas is-paper">
          <svg viewBox="0 0 400 360" {...svg} className="drag-svg" role="group" aria-label="하트 다듬기">
            <path d={whole(right, left)} fill={flipped && score >= 90 ? '#F2857D' : '#F9CFC9'} />
            <path d={whole(goal, goal)} fill="none" stroke="#81897A" strokeWidth="2" strokeDasharray="6 6" />
            <path d={half(right)} fill="none" stroke="#A83240" strokeWidth="3" />
            {line(right.a, right.ao)}{line(right.bi, right.b)}{line(right.b, right.bo)}{line(right.c, right.ci)}
            {['a', 'c'].map((id) => <rect key={id} x={right[id][0] - 6} y={right[id][1] - 6} width="12" height="12" fill="#fff" stroke="#222620" strokeWidth="2" />)}
            {['ao', 'bi', 'bo', 'ci', 'b'].map((id) => (
              <g key={id} className="lab-grab" tabIndex="0" role="button" aria-label={`${names[id]}, 화살표 키로도 움직여요`} onPointerDown={start(id)} onKeyDown={arrowMove((dx, dy) => move(id, { dx, dy }), 4)}>
                <circle cx={right[id][0]} cy={right[id][1]} r="24" fill="transparent" />
                {id === 'b' ? <rect x={right.b[0] - 8} y={right.b[1] - 8} width="16" height="16" fill="#222620" /> : <circle cx={right[id][0]} cy={right[id][1]} r="9" fill="#C9F451" stroke="#5F48A0" strokeWidth="3" />}
              </g>
            ))}
          </svg>
        </div>
        <div className="app-side">
          <p className="app-side-title">맞은 정도</p>
          <p className="big-score">{score}<small>%</small></p>
          <span className="mini-progress" aria-hidden="true"><i style={{ width: `${score}%` }} /></span>
          <button type="button" className="app-wide-button" onClick={() => { setLeft(right); setFlipped(true); }}><FlipHorizontal2 className="h-5 w-5" />반사해서 왼쪽 만들기</button>
          <ul className="app-legend"><li><i className="mark-square" />점: 검은 네모</li><li><i className="mark-handle" />손잡이: 연두색 동그라미</li><li><i className="mark-dash" />목표: 점선</li></ul>
        </div>
      </div>
    </LabShell>
  );
}
