import { useState } from 'react';
import { LabShell, Scenery } from './Lab.jsx';

const modes = [['normal', '표준'], ['multiply', '곱하기'], ['screen', '스크린'], ['lighten', '밝게 하기'], ['overlay', '오버레이']];
const notes = { normal: '표준은 위 그림이 아래를 그대로 덮어요.', multiply: '곱하기는 흰색이 사라지고 어두운 곳만 남아요.', screen: '스크린은 검정이 사라지고 밝은 곳만 남아요.', lighten: '밝게 하기는 둘을 비교해 더 밝은 쪽만 보여요. 검정이 사라져요.', overlay: '오버레이는 밝은 곳은 더 밝게, 어두운 곳은 더 어둡게 해요. 배경이 깨끗하게 사라지지는 않아요.' };
const pictures = { fire: { name: '검은 배경 불꽃', good: ['screen', 'lighten'] }, ink: { name: '흰 배경 손글씨', good: ['multiply'] } };
const rays = Array.from({ length: 22 }, (_, i) => i * (360 / 22));

export default function BlendLab({ learned }) {
  const [picture, setPicture] = useState('fire');
  const [mode, setMode] = useState({ fire: 'normal', ink: 'normal' });
  const now = mode[picture];
  const ok = (id) => pictures[id].good.includes(mode[id]);
  return (
    <LabShell id="blend" goals={[['불꽃의 검은 배경 없애기', ok('fire')], ['손글씨의 흰 배경 없애기', ok('ink')]]} message={now === 'normal' ? `${pictures[picture].name}이 풍경을 가리고 있어요. 혼합 모드를 하나씩 눌러 보세요.` : notes[now]} tone={now !== 'normal' && !ok(picture) ? 'bad' : ''} learned={learned} onReset={() => { setMode({ fire: 'normal', ink: 'normal' }); setPicture('fire'); }}>
      <div className="app-window is-wide">
        <div className="app-canvas">
          <svg viewBox="0 0 420 300" role="img" aria-label="풍경 위에 겹친 그림" style={{ isolation: 'isolate' }}>
            <Scenery w={420} h={300} id="blend" />
            <rect width="420" height="300" fill="#13213A" opacity={picture === 'fire' ? 0.55 : 0} />
            {picture === 'fire' ? (
              <g style={{ mixBlendMode: mode.fire }}><rect x="60" y="22" width="300" height="220" fill="#000" />{[[160, 110, 72, '#FFB347'], [272, 92, 52, '#FF6FA3'], [236, 176, 38, '#7FE0FF']].map(([x, y, r, color]) => <g key={color} transform={`translate(${x} ${y})`} stroke={color} strokeWidth="3" strokeLinecap="round">{rays.map((a) => <path key={a} d={`M${r * 0.28} 0H${r * 0.92}`} transform={`rotate(${a})`} />)}<circle r={r * 0.14} fill="#fff" stroke="none" />{rays.map((a) => <circle key={a} cx={r} r="2.6" fill="#fff" stroke="none" transform={`rotate(${a})`} />)}</g>)}</g>
            ) : (
              <g style={{ mixBlendMode: mode.ink }}><rect x="60" y="40" width="300" height="190" fill="#fff" /><g fill="none" stroke="#1C1C1C" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M112 88h44c0 22-14 40-36 50M190 78v74M190 110h22M112 168c40-6 66-6 100-2M256 92c-22 0-28 38 0 38s24-38 0-38M308 78v110M308 124h22M240 168c4 28 54 28 56 0" /></g></g>
            )}
          </svg>
        </div>
        <div className="app-side">
          <p className="app-side-title">위에 얹을 그림</p>
          <div className="seg" role="group" aria-label="위에 얹을 그림">{Object.entries(pictures).map(([id, item]) => <button key={id} type="button" aria-pressed={picture === id} onClick={() => setPicture(id)}>{item.name}</button>)}</div>
          <p className="app-side-title">혼합 모드</p>
          <div className="mode-list" role="group" aria-label="혼합 모드">{modes.map(([id, name]) => <button key={id} type="button" aria-pressed={now === id} onClick={() => setMode({ ...mode, [picture]: id })}>{name}</button>)}</div>
        </div>
      </div>
    </LabShell>
  );
}
