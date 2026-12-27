import { Scissors } from 'lucide-react';
import { useState } from 'react';
import { arrowMove, LabShell, Scenery, useSvgDrag } from './Lab.jsx';

// 1mm를 4로 그린다. 재단선 안쪽은 90 x 70mm, 도련 3mm, 안전선은 안쪽 4mm.
const MM = 4;
const TRIM = { x: 40, y: 40, w: 90 * MM, h: 70 * MM };
const BLEED = 3 * MM;
const SAFE = 4 * MM;
const first = { l: TRIM.x, t: TRIM.y, r: TRIM.x + TRIM.w, b: TRIM.y + TRIM.h, tx: TRIM.x + 6, ty: TRIM.y + TRIM.h - 10 };
const TW = 190;
const TH = 34;

function Page({ p }) {
  return <><rect x="0" y="0" width="440" height="360" fill="#fff" /><Scenery x={p.l} y={p.t} w={p.r - p.l} h={p.b - p.t} id="bleed" road={false} /><text x={p.tx} y={p.ty} fontSize="36" fontWeight="900" fill="#fff">산으로 가자</text></>;
}

export default function BleedLab({ learned }) {
  const [p, setP] = useState(first);
  const [cut, setCut] = useState(null);
  const [tries, setTries] = useState(0);
  const snap = (value, lines) => { const near = lines.find((line) => Math.abs(line - value) < 5); return near ?? value; };
  const xs = [TRIM.x - BLEED, TRIM.x, TRIM.x + TRIM.w, TRIM.x + TRIM.w + BLEED];
  const ys = [TRIM.y - BLEED, TRIM.y, TRIM.y + TRIM.h, TRIM.y + TRIM.h + BLEED];

  const move = (what, { x, y, dx, dy }) => {
    setCut(null);
    setP((now) => {
      if (what === 'title') return { ...now, tx: Math.max(20, Math.min(440 - TW, now.tx + dx)), ty: Math.max(50, Math.min(345, now.ty + dy)) };
      const next = { ...now };
      if (what.includes('l')) next.l = snap(Math.max(8, Math.min(180, x)), xs);
      if (what.includes('r')) next.r = snap(Math.max(260, Math.min(432, x)), xs);
      if (what.includes('t')) next.t = snap(Math.max(8, Math.min(150, y)), ys);
      if (what.includes('b')) next.b = snap(Math.max(210, Math.min(352, y)), ys);
      return next;
    });
  };
  const [svg, start] = useSvgDrag(move);
  const corners = { lt: [p.l, p.t], rt: [p.r, p.t], lb: [p.l, p.b], rb: [p.r, p.b] };
  const nudge = (id) => arrowMove((dx, dy) => move(id, { x: corners[id][0] + dx, y: corners[id][1] + dy }), 6);

  const bleedOk = p.l <= xs[0] && p.r >= xs[3] && p.t <= ys[0] && p.b >= ys[3];
  const safeOk = p.tx >= TRIM.x + SAFE && p.tx + TW <= TRIM.x + TRIM.w - SAFE && p.ty - TH >= TRIM.y + SAFE && p.ty + 6 <= TRIM.y + TRIM.h - SAFE;

  const trim = () => {
    // 재단기는 늘 조금씩 어긋난다. 여기서는 1~1.8mm로 흉내 낸다.
    const off = () => (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 0.8) * MM;
    const shift = [off(), off()];
    const box = { x: TRIM.x + shift[0], y: TRIM.y + shift[1], w: TRIM.w, h: TRIM.h };
    const gaps = [p.l > box.x && '왼쪽', p.r < box.x + box.w && '오른쪽', p.t > box.y && '위쪽', p.b < box.y + box.h && '아래쪽'].filter(Boolean);
    setCut({ box, gaps }); setTries(tries + 1);
  };
  const good = cut && !cut.gaps.length && bleedOk && safeOk;
  const message = !cut ? (!tries ? '사진이 재단선에 딱 맞아 있어요. 이대로 먼저 잘라 보세요.' : !bleedOk ? '네 모서리의 연두색 네모를 바깥 빨간 선까지 끌어요.' : !safeOk ? '이제 제목을 초록 점선 안으로 끌어요.' : '준비가 다 됐어요. 재단하기를 다시 눌러 보세요.')
    : cut.gaps.length ? `${cut.gaps.join(', ')}에 흰 줄이 남았어요. 사진 모서리를 바깥 빨간 선까지 늘리고 다시 잘라요.`
      : !bleedOk ? '이번에는 운이 좋았어요. 수백 권을 자르면 어긋나는 책이 나와요. 네 모서리를 모두 빨간 선까지 늘려요.'
        : '흰 줄은 없어요. 그런데 제목이 가장자리에 너무 붙어 있어요. 초록 선 안으로 옮겨요.';

  return (
    <LabShell id="bleed" goals={[['이대로 한 번 잘라 보기', tries > 0], ['사진을 도련 선까지 늘리기', bleedOk], ['제목을 안전선 안으로', safeOk], ['다시 재단해서 확인하기', Boolean(good)]]} message={message} tone={cut && !good ? 'bad' : ''} learned={learned} onReset={() => { setP(first); setCut(null); setTries(0); }}>
      <div className="app-window is-wide">
        <div className="app-canvas is-cutter">
          {!cut ? (
            <svg viewBox="0 0 440 360" {...svg} className="drag-svg" role="group" aria-label="인쇄할 쪽">
              <Page p={p} />
              <rect x={TRIM.x - BLEED} y={TRIM.y - BLEED} width={TRIM.w + BLEED * 2} height={TRIM.h + BLEED * 2} fill="none" stroke="#D8333F" strokeWidth="2" />
              <rect x={TRIM.x} y={TRIM.y} width={TRIM.w} height={TRIM.h} fill="none" stroke="#222620" strokeWidth="2" />
              <rect x={TRIM.x + SAFE} y={TRIM.y + SAFE} width={TRIM.w - SAFE * 2} height={TRIM.h - SAFE * 2} fill="none" stroke="#3E9B3A" strokeWidth="2" strokeDasharray="7 5" />
              <g className="lab-grab" tabIndex="0" role="button" aria-label="제목 옮기기, 화살표 키로도 돼요" onPointerDown={start('title')} onKeyDown={arrowMove((dx, dy) => move('title', { dx, dy }))}><rect x={p.tx - 6} y={p.ty - TH - 6} width={TW + 12} height={TH + 20} fill="#fff" fillOpacity=".12" stroke="#fff" strokeDasharray="4 4" /></g>
              {Object.entries(corners).map(([id, [x, y]]) => <g key={id} className="lab-grab" tabIndex="0" role="button" aria-label="사진 모서리, 화살표 키로도 돼요" onPointerDown={start(id)} onKeyDown={nudge(id)}><circle cx={x} cy={y} r="24" fill="transparent" /><rect x={x - 8} y={y - 8} width="16" height="16" fill="#C9F451" stroke="#222620" strokeWidth="2" /></g>)}
            </svg>
          ) : (
            <svg viewBox="0 0 440 360" role="img" aria-label="잘라 낸 결과" className="cut-result">
              <rect width="440" height="360" fill="#565E52" />
              <svg x="40" y="40" width={TRIM.w} height={TRIM.h} viewBox={`${cut.box.x} ${cut.box.y} ${cut.box.w} ${cut.box.h}`}><Page p={p} /></svg>
              {cut.gaps.length > 0 && <text x="220" y="26" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">흰 줄이 보이나요?</text>}
            </svg>
          )}
        </div>
        <div className="app-side">
          <button type="button" className="app-wide-button" onClick={cut ? () => setCut(null) : trim}><Scissors className="h-5 w-5" />{cut ? '다시 고치기' : '재단하기'}</button>
          <ul className="app-legend"><li><i className="line-red" />도련: 배경을 여기까지 늘려요</li><li><i className="line-black" />재단선: 칼이 지나가는 자리</li><li><i className="line-green" />안전선: 글자는 이 안에</li></ul>
          <p className="app-hint">도련 3mm와 안쪽 4mm는 보기예요. 실제 숫자는 인쇄소나 부크크 안내를 따라요. 배경이 흰색인 쪽은 늘릴 것이 없어요.</p>
        </div>
      </div>
    </LabShell>
  );
}
