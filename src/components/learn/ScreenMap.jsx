import { Bandage, Blend, Brush, ChartSpline, Circle, CirclePlus, Crop, Eraser, Eye, FlipHorizontal2, Folder, Frame, Hexagon, Lasso, Link, Lock, MousePointer2, Move, PaintBucket, PenTool, Pipette, Scaling, Slash, Slice, Spline, Square, SquareDashed, SquareDashedMousePointer, SquarePlus, Timer, Trash2, Type } from 'lucide-react';

import { forOS } from './Keys.jsx';

// 프로그램 화면을 단순하게 그리고 누를 자리에 번호를 붙인다. 메뉴, 도구, 패널은 진짜 자리에 놓고 진짜와 비슷한 그림을 쓴다.
const menus = {
  Photoshop: ['파일', '편집', '이미지', '레이어', '문자', '선택', '필터', '보기', '창'],
  Illustrator: ['파일', '편집', '오브젝트', '문자', '선택', '효과', '보기', '윈도우'],
  InDesign: ['파일', '편집', '레이아웃', '문자', '개체', '표', '보기', '창'],
  'Premiere Pro': ['파일', '편집', '클립', '시퀀스', '보기', '창'],
  'After Effects': ['파일', '편집', '컴포지션', '레이어', '효과', '보기', '창'],
};
// [이름에 들어 있는 말, 그림, 속을 채울지]. 위에서부터 먼저 맞는 것을 쓴다.
const toolBox = {
  Photoshop: [[/이동/, Move], [/선택 윤곽/, SquareDashed], [/올가미/, Lasso], [/개체 선택|자동 선택/, SquareDashedMousePointer], [/자르기/, Crop], [/스포이드/, Pipette], [/복구/, Bandage], [/브러시|지금 켜진/, Brush], [/지우개/, Eraser], [/그레이디언트/, Blend], [/펜/, PenTool], [/문자/, Type], [/사각형 도구/, Square]],
  Illustrator: [[/^선택 도구/, MousePointer2, true], [/직접 선택/, MousePointer2], [/고정점 추가/, CirclePlus], [/고정점 도구/, Spline], [/펜/, PenTool], [/문자/, Type], [/^선 도구/, Slash], [/원형/, Circle], [/다각형/, Hexagon], [/사각형/, Square], [/칼/, Slice], [/반사/, FlipHorizontal2], [/크기 조절/, Scaling], [/페인트/, PaintBucket], [/대지/, Frame]],
  'After Effects': [[/^선택/, MousePointer2, true], [/손/, Move], [/회전/, Scaling], [/타원/, Circle], [/펜/, PenTool], [/문자/, Type]],
};
const lists = {
  paragraph: ['단락 스타일', ['기본 단락', '장 제목', '본문'], 1],
  appearance: ['모양', ['획', '칠', '거칠게 하기'], 2],
  scale: ['효과 컨트롤', ['위치', '비율 조정', '회전'], 1],
};
const W = 360; const PX = 222;
const word = (x, y, text, props) => <text x={x} y={y} fill="#D5DACC" fontSize="11.5" fontWeight="600" {...props}>{text}</text>;
// 타임라인에서 누를 자리 [x, y, 너비, 높이]
const timeSpots = {
  layer: [4, 197, 136, 23], watch: [20, 223, 22, 23], f15: [223, 175, 34, 72], f30: [313, 175, 34, 72], ends: [139, 224, 22, 22], graph: [112, 174, 24, 21],
  caption: [70, 176, 200, 19], clip: [70, 197, 84, 23], voice: [70, 221, 262, 21], music: [70, 243, 262, 21], volume: [70, 249, 262, 9],
};
const Key = ({ x }) => <path d={`M${x} 228l7 7-7 7-7-7Z`} fill="#F7B733" stroke="#222620" />;

function TimeLine({ program, frames }) {
  if (program === 'After Effects') return (
    <g><ChartSpline x="117" y="177" width="15" height="15" stroke="#C3C9BA" />{[0, 15, 30].map((f, i) => <g key={f}>{word(150 + i * 90, 189, `${f}f`, { textAnchor: 'middle' })}<path d={`M${150 + i * 90} 196v52`} stroke="#525A4C" /></g>)}
      <path d={`M0 197h${W}v23H0Z`} fill="#55614A" />{word(12, 213, '1')}{word(30, 213, '공')}<rect x="150" y="201" width="180" height="15" rx="3" fill="#8D6FD1" />
      <Timer x="24" y="227" width="15" height="15" stroke="#8FC7F2" strokeWidth="2.4" />{word(48, 239, '위치')}{[150, 240, 330].slice(0, frames).map((x) => <Key key={x} x={x} />)}</g>
  );
  return (
    <g>{[['자막', 190], ['그림', 213], ['목소리', 236], ['음악', 258]].map(([name, y]) => <g key={name}>{word(10, y, name)}</g>)}
      <rect x="72" y="178" width="80" height="15" rx="3" fill="#D98FC4" /><rect x="156" y="178" width="110" height="15" rx="3" fill="#D98FC4" />
      {[[72, 80], [154, 90], [246, 84]].map(([x, w], i) => <g key={x}><rect x={x} y="199" width={w} height="19" rx="3" fill="#8D6FD1" /><path d={`M${x + 4} 214l8-9 7 6 6-4 8 7Z`} fill={['#CFE0D2', '#F2DDA0', '#F4B9A7'][i]} /></g>)}
      <rect x="72" y="223" width="258" height="17" rx="3" fill="#3E7F74" /><path d={Array.from({ length: 50 }, (_, i) => `M${76 + i * 5} ${231.5 - ((i * 7) % 6) - 1}v${(((i * 7) % 6) + 1) * 2}`).join('')} stroke="#BFE3D8" strokeWidth="1.6" />
      <rect x="72" y="245" width="258" height="17" rx="3" fill="#2F5E57" /><path d="M72 255H330" stroke="#F7B733" strokeWidth="2" /></g>
  );
}
const wide = (text, size = 12.5) => [...text].reduce((sum, letter) => sum + (/[가-힣]/.test(letter) ? size * 0.93 : letter === ' ' ? size * 0.3 : size * 0.6), 0);

function Tag({ x, y, n, text, Icon, solid, dim }) {
  return <g transform={`translate(${x} ${y})`}><rect width={tagWidth(text, n, Icon)} height="22" rx="5" fill={dim ? '#F4F6EE' : '#C9F451'} stroke="#222620" />{n && <><circle cx="12" cy="11" r="8.5" fill="#B4283A" /><text x="12" y="15.2" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">{n}</text></>}{Icon && <Icon x="25" y="4" width="14" height="14" stroke="#222620" strokeWidth="2.4" fill={solid ? '#222620' : 'none'} />}<text x={(n ? 24 : 7) + (Icon ? 19 : 0)} y="15.5" fill="#222620" fontSize="12.5" fontWeight="700">{text}</text></g>;
}
const tagWidth = (text, n, Icon) => wide(text) + (n ? 31 : 14) + (Icon ? 19 : 0);

function LayerRows({ layers }) {
  return layers.slice(0, 5).map((layer, i) => {
    const y = 104 + i * 26; const x = PX + 24 + (layer.clip ? 10 : 0);
    const thumb = layer.kind === 'text' ? '#fff' : layer.dark ? '#111' : layer.kind === 'photo' || /사진|풍경|인물|그림자|잎|그림|액자|물건/.test(layer.n) ? '#9CC4D8' : '#fff';
    return (
      <g key={layer.n + i}>
        <path d={`M${PX} ${y}h${W - PX}v26h-${W - PX}Z`} fill={layer.on ? '#55614A' : 'none'} />
        {!layer.off && <Eye x={PX + 6} y={y + 7} width="12" height="12" stroke="#C3C9BA" />}
        {layer.clip && <path d={`M${x - 5} ${y + 7}v8m-3-3 3 3 3-3`} fill="none" stroke="#D5DACC" strokeWidth="1.4" />}
        <rect x={x} y={y + 5} width="16" height="16" rx="1.5" fill={thumb} />{layer.kind === 'text' && <text x={x + 8} y={y + 17.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#222620">T</text>}
        {thumb === '#9CC4D8' && <path d={`M${x} ${y + 17}l5-5 4 4 3-2 4 4v3H${x}Z`} fill="#4E7A68" />}
        {layer.mask && <rect x={x + 20} y={y + 5} width="16" height="16" rx="1.5" fill="#fff" stroke="#222620" />}
        {word(x + (layer.mask ? 41 : 22), y + 17, wide(layer.n, 11.5) > 84 ? `${layer.n.slice(0, 6)}…` : layer.n)}
        {layer.lock && <Lock x={W - 20} y={y + 7} width="12" height="12" stroke="#fff" />}
      </g>
    );
  });
}
// 패널을 그리고, 이름을 주면 그 자리의 네모 [x, y, 너비, 높이]를 돌려준다.
const spotBox = (at, layers) => {
  if (/^\d+$/.test(at)) return [PX, 104 + Number(at) * 26, W - PX, 26];
  if (/^\d+\/\d+$/.test(at)) return [PX, 102 + Number(at.split('/')[1]) * 26, W - PX, 4];
  if (/^lock\d$/.test(at)) return [W - 24, 104 + Number(at.slice(4)) * 26 + 3, 20, 20];
  return { blend: [PX + 3, 65, 50, 22], opacity: [PX + 55, 65, W - PX - 58, 20], fill: [PX + 55, 84, W - PX - 58, 19], mask: [PX + 30, 239, 20, 18], new: [PX + 84, 239, 20, 18],
    fillcolor: [PX + 8, 68, 62, 20], stroke: [PX + 72, 68, 58, 20], align: [PX + 8, 116, 118, 20], unite: [PX + 8, 164, 20, 20], divide: [PX + 8, 188, 20, 20], trace: [PX + 8, 220, 118, 22] }[at] || (lists[at] ? [PX, 78 + lists[at][2] * 28, W - PX, 28] : layers ? [PX, 104, W - PX, 26] : [PX, 60, W - PX, 28]);
};
const kindOf = (at) => (!at ? null : lists[at] ? at : ['fillcolor', 'stroke', 'align', 'unite', 'divide', 'trace'].includes(at) ? 'props' : 'layers');

function Panel({ kind, layers, trace, ps }) {
  if (kind === 'layers' && layers) return (
    <g>{word(PX + 8, 60, '레이어', { fontWeight: 750, fill: '#fff' })}
      {ps && <><rect x={PX + 6} y="68" width="44" height="16" rx="3" fill="#22261F" />{word(PX + 11, 80, '표준', { fontSize: 11 })}
      <rect x={PX + 58} y="68" width={W - PX - 64} height="16" rx="3" fill="#22261F" />{word(PX + 61, 80, '불투명도 100', { fontSize: 11 })}
      <rect x={PX + 58} y="85" width={W - PX - 64} height="16" rx="3" fill="#22261F" />{word(PX + 61, 97, '칠 100', { fontSize: 11 })}</>}
      <LayerRows layers={layers} />
      <path d={`M${PX} 236h${W - PX}v26h-${W - PX}Z`} fill="#22261F" />
      <Link x={PX + 9} y="242" width="12" height="12" stroke="#C3C9BA" /><g fill="none" stroke="#C3C9BA" strokeWidth="1.5"><rect x={PX + 34} y="243" width="12" height="10" rx="1" /><circle cx={PX + 40} cy="248" r="2.6" /></g><Folder x={PX + 61} y="242" width="12" height="12" stroke="#C3C9BA" /><SquarePlus x={PX + 88} y="242" width="12" height="12" stroke="#C3C9BA" /><Trash2 x={PX + 114} y="242" width="12" height="12" stroke="#C3C9BA" /></g>
  );
  if (lists[kind]) return <g>{word(PX + 8, 64, lists[kind][0], { fontWeight: 750, fill: '#fff' })}{lists[kind][1].map((name, i) => <g key={name}><path d={`M${PX} ${78 + i * 28}h${W - PX}v28h-${W - PX}Z`} fill={i === lists[kind][2] ? '#55614A' : 'none'} />{word(PX + 14, 96 + i * 28, name)}{kind === 'scale' && word(W - 58, 96 + i * 28, ['540', '100', '0'][i], { fill: '#8FC7F2' })}</g>)}</g>;
  if (kind === 'props') return (
    <g>{word(PX + 8, 61, '속성', { fontWeight: 750, fill: '#fff' })}<rect x={PX + 12} y="71" width="14" height="14" fill="#E5483F" stroke="#fff" />{word(PX + 31, 82, '칠')}<rect x={PX + 76} y="71" width="14" height="14" fill="none" stroke="#fff" strokeWidth="4" />{word(PX + 96, 82, '획')}
      {word(PX + 8, 109, '정렬', { fontWeight: 750, fill: '#fff' })}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={i < 3 ? `M${PX + 14 + i * 23 + i * 5} 119v14m-4-10h8m-6 5h10` : `M${PX + 14 + i * 24} 126h14m-10-4v8m5-10v12`} stroke="#C3C9BA" strokeWidth="2" fill="none" />)}
      {word(PX + 8, 157, '패스파인더', { fontWeight: 750, fill: '#fff' })}{[0, 1, 2, 3].map((i) => <g key={i} fill={i === 0 ? '#C3C9BA' : 'none'} stroke="#C3C9BA"><rect x={PX + 11 + i * 26} y="167" width="9" height="9" /><rect x={PX + 16 + i * 26} y="172" width="9" height="9" /></g>)}{[0, 1, 2, 3, 4].map((i) => <g key={i} fill="none" stroke="#C3C9BA"><rect x={PX + 11 + i * 26} y="191" width="9" height="9" fill={i === 0 ? '#7F8978' : 'none'} /><rect x={PX + 16 + i * 26} y="196" width="9" height="9" fill={i === 0 ? '#C3C9BA' : 'none'} /></g>)}
      {trace && <><rect x={PX + 8} y="220" width="118" height="22" rx="4" fill="#55614A" />{word(PX + 34, 235, '이미지 추적')}</>}</g>
  );
  return <g fill="#525A4C">{[62, 80, 98, 134, 152, 170, 188].map((y) => <rect key={y} x={PX + 10} y={y} width={y % 4 ? 100 : 76} height="7" rx="3" />)}</g>;
}

export default function ScreenMap({ program, spots: plain, layers, os, frames }) {
  const spots = plain.map((spot) => ({ ...spot, text: forOS(spot.text, os), path: spot.path.map((part) => forOS(part, os)) }));
  const names = menus[program];
  // 그림 위에서 하는 일만 있으면 자리를 짚어 줄 것이 없으니 글만 둔다.
  if (!names || !spots.some((spot) => spot.kind !== 'canvas')) return null;
  const timed = ['Premiere Pro', 'After Effects'].includes(program);
  const H = timed ? 316 : 262;
  const top = program === 'After Effects';
  const box = toolBox[program] || [];
  const step = W / names.length;
  const floor = timed ? 172 : H;
  const gap = Math.min(20, (floor - 50) / Math.max(1, box.length));
  const kind = spots.map((spot) => (spot.kind === 'panel' ? kindOf(spot.at) : null)).find(Boolean) || (program === 'Photoshop' && layers ? 'layers' : null);
  // 메뉴 꼬리표에 반쯤 가리는 이름은 아예 쓰지 않는다.
  const open = spots.filter((spot) => spot.kind === 'menu').map((spot) => { const x = Math.max(3, Math.min(W - 3 - tagWidth(spot.path[0], 1), names.indexOf(spot.path[0]) * step)); return [x - 4, x + tagWidth(spot.path[0], 1) + 10]; });
  const placed = []; const marks = []; const lit = [];
  // 꼬리표끼리 겹치면 위아래로 조금 비킨다.
  const put = (key, x, y, props, still) => {
    const w = tagWidth(props.text, props.n, props.Icon); const left = Math.max(3, Math.min(W - 3 - w, x));
    const clear = (at) => at >= 24 && at <= (timed ? 146 : H - 25) && placed.every(([px, py, pw]) => left + w + 3 < px || px + pw + 3 < left || Math.abs(py - at) >= 25);
    let at = y;
    if (!still) for (let d = 0; d < 200 && !clear(at); d += 3) at = clear(y + d) ? y + d : clear(y - d) ? y - d : at;
    placed.push([left, at, w]); marks.push(<Tag key={key} x={left} y={at} {...props} />);
    return at;
  };
  let timeAt = 0;
  const order = { menu: 0, tool: 1, opt: 2, panel: 3, time: 4, canvas: 5 };
  spots.map((spot, index) => ({ ...spot, n: index + 1 })).sort((a, b) => order[a.kind] - order[b.kind]).forEach((spot) => {
    const { n } = spot;
    if (spot.kind === 'menu') {
      const x = Math.max(0, names.indexOf(spot.path[0])) * step;
      put(`${n}`, x, 1, { n, text: spot.path[0] }, true);
      const span = spot.path.slice(1).reduce((most, part, i) => Math.max(most, wide(part) + 14 + i * 26), 0);
      const from = Math.min(x, (kind ? PX : W) - 6 - span);
      spot.path.slice(1).forEach((part, i) => put(`${n}-${i}`, from + i * 26, 25 + i * 24, { text: part, dim: true }, true));
    } else if (spot.kind === 'tool') {
      const row = Math.max(0, box.findIndex(([test]) => test.test(spot.text))); const [, Icon, solid] = box[row];
      if (top) { lit.push(<rect key={n} x={8 + row * 24} y="24" width="22" height="19" rx="4" fill="#C9F451" />); put(`${n}`, 8 + row * 24, 48, { n, text: spot.text, Icon, solid }); } else { const y = 47 + row * gap; lit.push(<rect key={n} x="4" y={y - 1} width="24" height={gap} rx="4" fill="#C9F451" />); put(`${n}`, 33, y + gap / 2 - 12, { n, text: spot.text, Icon, solid }); }
      lit.push(<Icon key={`i${n}`} x={top ? 12 + row * 24 : 9} y={top ? 26.5 : 47 + row * gap} width="14" height="14" stroke="#222620" strokeWidth="2.4" fill={solid ? '#222620' : 'none'} />);
    } else if (spot.kind === 'opt') put(`${n}`, 60, 23, { n, text: spot.text }, true);
    else if (spot.kind === 'panel') {
      const [x, y, w, h] = spotBox(spot.at, layers); const cx = Math.min(W - 10, x + w - (h < 6 ? 14 : 0) - (w > 100 ? 12 : 0)); const cy = y + (h < 6 || w > 100 ? h / 2 : 0);
      lit.push(h < 6 ? <rect key={n} x={x} y={y} width={w} height={h} fill="#C9F451" /> : <rect key={n} x={x + 1.5} y={y + 1} width={w - 3} height={h - 2} rx="4" fill="none" stroke="#C9F451" strokeWidth="2.5" />);
      lit.push(<g key={`b${n}`}><circle cx={cx} cy={cy} r="8" fill="#B4283A" /><text x={cx} y={cy + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">{n}</text></g>);
      put(`${n}`, PX - 5 - tagWidth(spot.text, n), y + h / 2 - 11, { n, text: spot.text });
    } else if (spot.kind === 'time') { const [x, y, w, h] = timeSpots[spot.at];
      lit.push(<rect key={n} x={x} y={y} width={w} height={h} rx="4" fill="none" stroke="#C9F451" strokeWidth="2.5" />);
      if (spot.at === 'ends') lit.push(<rect key={`${n}e`} x={x + 180} y={y} width={w} height={h} rx="4" fill="none" stroke="#C9F451" strokeWidth="2.5" />);
      const bx = spot.at === 'volume' ? x + 130 : x + w; const by = h > 40 ? y + h : y + 2;
      lit.push(<g key={`b${n}`}><circle cx={bx} cy={by} r="8" fill="#B4283A" /><text x={bx} y={by + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">{n}</text></g>);
      put(`${n}`, x, 267 + timeAt * 24, { n, text: spot.text }, true); timeAt += 1; } else put(`${n}`, 128 - tagWidth(spot.text, n) / 2, timed ? 108 : 138, { n, text: spot.text });
  });
  const canvasBottom = timed ? 160 : 236;
  return (
    <figure className="screen-map">
      <figcaption>누를 곳 <span>번호 순서대로</span></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`누를 곳. ${spots.map((spot, i) => `${i + 1}번 ${spot.path.join(', ')}`).join('. ')}`}>
        <rect width={W} height={H} rx="8" fill="#3A3F38" />
        <path d={`M0 8a8 8 0 0 1 8-8h${W - 16}a8 8 0 0 1 8 8v14H0Z`} fill="#22261F" />
        {names.map((name, i) => !open.some(([from, to]) => i * step + step / 2 + wide(name, 11) / 2 > from && i * step + step / 2 - wide(name, 11) / 2 < to) && <text key={name} x={i * step + step / 2} y="15.5" textAnchor="middle" fill="#AEB5A4" fontSize="11">{name}</text>)}
        <path d={`M0 22h${W}v22H0Z`} fill="#2F332E" />
        {!top && [0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 46} y="30" width="34" height="6" rx="3" fill="#525A4C" />)}
        {!top && box.length > 0 && <path d={`M0 45h32v${floor - 45}H0Z`} fill="#2F332E" />}
        {box.map(([, Icon, solid], i) => <Icon key={i} x={top ? 12 + i * 24 : 9} y={top ? 26.5 : 47 + i * gap} width={top ? 14 : 13} height={top ? 14 : 13} stroke="#AEB5A4" strokeWidth="2" fill={solid ? '#AEB5A4' : 'none'} />)}
        <path d={`M${PX} 45h${W - PX}v${floor - 45}H${PX}Z`} fill="#2F332E" /><Panel ps={program === 'Photoshop'} kind={kind} layers={layers} trace={spots.some((spot) => spot.at === 'trace')} />
        <path d={`M46 58H208V${canvasBottom}H46Z`} fill="#F7F8F3" />
        {program === 'InDesign' ? <g fill="#CDD2C4"><rect x="62" y="74" width="80" height="10" rx="2" fill="#8E9684" />{[98, 110, 122, 134, 146, 158, 170, 182, 194].map((y) => <rect key={y} x="62" y={y} width={y % 5 ? 128 : 100} height="5" rx="2" />)}</g>
          : program === 'Illustrator' ? <g fill="none" stroke="#B9C0AE" strokeWidth="2"><circle cx="104" cy="150" r="36" /><rect x="118" y="130" width="62" height="62" /></g>
            : <><path d={`M46 ${canvasBottom - 34}l46-36 34 24 30-22 52 38v30H46Z`} fill="#CFE0D2" /><circle cx="176" cy="82" r="10" fill="#F2DDA0" /></>}
        {timed && <><path d={`M0 172h${W}v${H - 180}a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z`} fill="#22261F" /><TimeLine program={program} frames={frames ?? (spots.some((spot) => spot.kind === 'tool') ? 0 : 3)} /></>}
        {lit}{marks}
      </svg>
    </figure>
  );
}
