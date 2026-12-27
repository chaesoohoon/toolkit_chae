import { ChevronDown, ChevronUp, CornerDownRight, Eye } from 'lucide-react';
import { Fragment, useState } from 'react';
import { arrowMove, HoldKey, LabShell, Scenery, useHoldKey, useSvgDrag } from './Lab.jsx';

const NAMES = { title: '제목', frame: '동그란 틀', photo: '풍경 사진', paper: '배경' };
const FRAME = { x: 160, y: 158, r: 96 };
const first = { order: ['title', 'frame', 'photo', 'paper'], clipped: [], pos: { photo: [-34, -8], title: [0, 0] } };

function Shape({ id, pos, white, drag, move }) {
  const [dx, dy] = pos[id] || [0, 0];
  const on = drag ? { onPointerDown: drag(id), className: 'lab-grab', tabIndex: 0, role: 'button', 'aria-label': `${NAMES[id]} 옮기기, 화살표 키로도 돼요`, onKeyDown: arrowMove((x, y) => move(id, { dx: x, dy: y })) } : {};
  if (id === 'paper') return <rect width="320" height="400" fill={white ? '#fff' : '#F2EEDF'} />;
  if (id === 'frame') return <circle cx={FRAME.x} cy={FRAME.y} r={FRAME.r} fill={white ? '#fff' : '#5F48A0'} />;
  if (id === 'photo') return white ? <rect x={10 + dx} y={48 + dy} width="260" height="212" fill="#fff" /> : <g {...on}><Scenery x={10 + dx} y={48 + dy} w={260} h={212} id="clip" /></g>;
  return <g {...on} fill={white ? '#fff' : '#222620'} transform={`translate(${dx} ${dy})`}><text x="26" y="330" fontSize="36" fontWeight="900">여름의 끝</text><text x="27" y="360" fontSize="15" fontWeight="650">8월 마지막 주 토요일</text></g>;
}

export default function ClippingLab({ learned }) {
  const [state, setState] = useState(first);
  const [picked, setPicked] = useState('photo');
  const [alt, setAlt] = useHoldKey('Alt');
  const [message, setMessage] = useState('사진이 틀 아래에 깔려 있어요. 풍경 사진을 고르고 한 칸 위로 올려요.');
  const [tone, setTone] = useState('');
  const { order, clipped, pos } = state;
  const say = (text, bad) => { setMessage(text); setTone(bad ? 'bad' : ''); };

  const move = (id, { dx, dy }) => setState((now) => ({ ...now, pos: { ...now.pos, [id]: [Math.max(-150, Math.min(170, now.pos[id][0] + dx)), Math.max(-150, Math.min(150, now.pos[id][1] + dy))] } }));
  const [svg, start] = useSvgDrag(move);

  const shift = (by) => {
    const at = order.indexOf(picked);
    const to = at + by;
    if (picked === 'paper' || to < 0 || to > 2) { say(picked === 'paper' ? '배경은 맨 아래에 잠겨 있어요.' : '더 갈 곳이 없어요.', true); return; }
    const next = [...order];
    [next[at], next[to]] = [next[to], next[at]];
    setState({ ...state, order: next, clipped: [] });
    say(clipped.length ? '순서를 바꾸니 클리핑이 풀렸어요. 순서를 먼저 맞추고 걸어요.' : next.indexOf('photo') === next.indexOf('frame') - 1 ? '좋아요. 사진이 틀 바로 위에 왔어요. 이제 Alt를 누른 채 두 레이어 사이를 눌러요.' : '사진이 틀 바로 위에 와야 해요.');
  };
  const clip = (upper, lower) => {
    if (!alt) { say('그냥 누르면 아무 일도 없어요. 먼저 Alt를 누르기로 켜요. PC에서는 진짜 Alt 키도 돼요.', true); return; }
    const on = !clipped.includes(upper);
    setState({ ...state, clipped: on ? [...clipped, upper] : clipped.filter((id) => id !== upper) });
    if (!on) say('한 번 더 누르면 풀려요. 다시 눌러 걸어요.', true);
    else if (upper === 'photo' && lower === 'frame') say('사진이 틀 안에 갇혔어요. 빈 곳이 보이면 그림에서 사진을 끌어 채워요.');
    else say(`${NAMES[upper]}이 ${NAMES[lower]} 모양 안에만 보여요. 우리가 원한 건 사진과 틀이에요.`, true);
  };

  const baseOf = (id) => { let at = order.indexOf(id) + 1; while (at < order.length && clipped.includes(order[at])) at += 1; return order[at]; };
  const photoClipped = clipped.includes('photo') && baseOf('photo') === 'frame';
  const [px, py] = pos.photo;
  const full = 10 + px <= FRAME.x - FRAME.r && 270 + px >= FRAME.x + FRAME.r && 48 + py <= FRAME.y - FRAME.r && 260 + py >= FRAME.y + FRAME.r;
  const goals = [['사진을 틀 바로 위로 올리기', order.indexOf('photo') === order.indexOf('frame') - 1], ['Alt 누르고 경계 누르기', photoClipped], ['사진을 끌어 틀 채우기', photoClipped && full]];

  return (
    <LabShell id="clipping" goals={goals} message={message} tone={tone} learned={learned} onReset={() => { setState(first); setPicked('photo'); say('사진이 틀 아래에 깔려 있어요. 풍경 사진을 고르고 한 칸 위로 올려요.'); }}>
      <div className="app-window">
        <div className="app-canvas">
          <svg viewBox="0 0 320 400" {...svg} className="drag-svg" role="img" aria-label="연습 포스터">
            <defs>{order.map((id) => <mask key={id} id={`clip-mask-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="400"><Shape id={id} pos={pos} white /></mask>)}</defs>
            {[...order].reverse().map((id) => <g key={id} mask={clipped.includes(id) ? `url(#clip-mask-${baseOf(id)})` : undefined}><Shape id={id} pos={pos} drag={['photo', 'title'].includes(id) ? start : null} move={move} /></g>)}
          </svg>
        </div>
        <div className="app-side">
          <p className="app-side-title">레이어</p>
          <ol className="lab-layers">
            {order.map((id, index) => (
              <Fragment key={id}>
                {index > 0 && <li className="layer-gap"><button type="button" className={alt ? 'is-alt' : ''} onClick={() => clip(order[index - 1], id)} aria-label={`${NAMES[order[index - 1]]}와 ${NAMES[id]} 사이 경계`}><span aria-hidden="true">{alt ? '↴ 여기' : ''}</span></button></li>}
                <li className={`${picked === id ? 'is-on' : ''} ${clipped.includes(id) ? 'is-clipped' : ''}`}>
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {clipped.includes(id) && <CornerDownRight className="h-4 w-4 shrink-0" aria-label="클리핑됨" />}
                  <button type="button" aria-pressed={picked === id} onClick={() => setPicked(id)}><span className={`hero-thumb thumb-${id === 'title' ? 'text' : id}`} aria-hidden="true">{id === 'title' ? 'T' : ''}</span><span className={id === 'frame' && photoClipped ? 'is-base' : ''}>{NAMES[id]}</span></button>
                </li>
              </Fragment>
            ))}
          </ol>
          <div className="app-buttons">
            <button type="button" onClick={() => shift(-1)}><ChevronUp className="h-4 w-4" />한 칸 위로</button>
            <button type="button" onClick={() => shift(1)}><ChevronDown className="h-4 w-4" />한 칸 아래로</button>
          </div>
          <HoldKey name="Alt" on={alt} onChange={setAlt} />
        </div>
      </div>
      <p className="lab-note">포토샵은 아래 레이어가 틀이에요. 일러스트의 클리핑 마스크는 반대로 맨 위 도형이 틀이 돼요.</p>
    </LabShell>
  );
}
