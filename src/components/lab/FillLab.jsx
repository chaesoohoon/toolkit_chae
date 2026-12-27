import { useState } from 'react';
import { LabShell, Slider } from './Lab.jsx';

const drops = ['M118 150c0-26 22-48 52-48s58 20 58 50-24 56-58 56-52-28-52-58Z', 'M262 96c0-13 11-22 25-22s26 9 26 23-12 24-26 24-25-11-25-25Z', 'M250 226c0-16 14-28 32-28s34 12 34 30-16 31-34 31-32-15-32-33Z'];

export default function FillLab({ learned }) {
  const [fill, setFill] = useState(100);
  const [opacity, setOpacity] = useState(100);
  const [style, setStyle] = useState(true);
  const [tried, setTried] = useState(false);
  const clear = fill === 0 && opacity === 100 && style;
  const [made, setMade] = useState(false);
  if (clear && !made) setMade(true);
  if (made && fill === 0 && !style && !tried) setTried(true);

  const message = !style && fill === 0 ? '스타일까지 끄니 아무것도 안 남아요. 칠 0%는 레이어 스타일이 있을 때만 쓸모가 있어요. 다시 켜 봐요.'
    : opacity < 40 && fill > 0 ? '불투명도를 내리면 반짝임과 그림자까지 같이 사라져요. 100%로 되돌리고 칠을 내려 봐요.'
      : fill === 0 && opacity === 100 ? '색은 사라지고 볼록한 효과만 남았어요. 이제 레이어 스타일을 껐다가 다시 켜 봐요.'
        : '칠 슬라이더를 끝까지 내려 보세요.';

  return (
    <LabShell id="fill" goals={[['칠을 0%로, 불투명도는 100%로', made], ['스타일을 꺼서 비교하기', tried], ['다시 켜서 물방울 되살리기', tried && clear]]} message={message} tone={(!style && fill === 0) || (opacity < 40 && fill > 0) ? 'bad' : ''} learned={learned} onReset={() => { setFill(100); setOpacity(100); setStyle(true); setMade(false); setTried(false); }}>
      <div className="app-window is-wide">
        <div className="app-canvas">
          <svg viewBox="0 0 440 320" role="img" aria-label="잎사귀 위 물방울">
            <defs>
              <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8CC152" /><stop offset="1" stopColor="#2F6B35" /></linearGradient>
              <linearGradient id="drop-in" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#062b12" stopOpacity=".5" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".62" /></linearGradient>
              <filter id="drop-blur" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="5" /></filter>
              <mask id="drop-out"><rect width="440" height="320" fill="#fff" />{drops.map((d) => <path key={d} d={d} fill="#000" />)}</mask>
            </defs>
            <rect width="440" height="320" fill="url(#leaf)" />
            <g fill="none" stroke="#C5E29A" strokeLinecap="round" opacity=".75"><path d="M-10 330 450 20" strokeWidth="7" />{[40, 110, 180, 250, 320].map((x) => <g key={x} strokeWidth="3"><path d={`M${x} ${302 - x * 0.67}q10-60 60-110`} /><path d={`M${x} ${302 - x * 0.67}q70-10 120 30`} /></g>)}</g>
            <g opacity={opacity / 100}>
              {style && <g mask="url(#drop-out)"><g filter="url(#drop-blur)" fill="#0B2A10" opacity=".55" transform="translate(6 9)">{drops.map((d) => <path key={d} d={d} />)}</g></g>}
              <g fill="#3AA0E8" opacity={fill / 100}>{drops.map((d) => <path key={d} d={d} />)}</g>
              {style && <g><g fill="url(#drop-in)">{drops.map((d) => <path key={d} d={d} />)}</g><g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5">{drops.map((d) => <path key={d} d={d} />)}</g><g fill="#fff"><ellipse cx="146" cy="128" rx="13" ry="8" transform="rotate(-32 146 128)" /><ellipse cx="275" cy="86" rx="6" ry="4" transform="rotate(-32 275 86)" /><ellipse cx="266" cy="214" rx="8" ry="5" transform="rotate(-32 266 214)" /></g></g>}
            </g>
          </svg>
        </div>
        <div className="app-side">
          <p className="app-side-title">물방울 레이어</p>
          <Slider label="불투명도" value={opacity} onChange={setOpacity} />
          <Slider label="칠" value={fill} onChange={setFill} />
          <button type="button" className="app-toggle" aria-pressed={style} onClick={() => setStyle(!style)}><i aria-hidden="true" />레이어 스타일 {style ? '켜짐' : '꺼짐'}</button>
          <p className="app-hint">경사와 엠보스, 내부 그림자, 드롭 섀도가 들어 있어요.</p>
        </div>
      </div>
    </LabShell>
  );
}
