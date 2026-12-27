import { useCallback, useEffect, useRef, useState } from 'react';
import { LabShell, Slider } from './Lab.jsx';

const W = 480;
const H = 360;
const apple = () => {
  const path = new Path2D('M240 118c-26-24-92-22-108 40-15 60 26 138 70 142 16 2 26-8 38-8s22 10 38 8c44-4 85-82 70-142-16-62-82-64-108-40Z');
  path.addPath(new Path2D('M236 120c-2-26 4-44 18-60l12 6c-12 16-16 32-14 54Z'));
  path.addPath(new Path2D('M262 88c10-26 38-36 64-30-6 28-34 42-64 30Z'));
  return path;
};
const layer = () => { const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; return canvas; };

function drawPicture(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#C9C4BB'); wall.addColorStop(0.68, '#B3ADA3'); wall.addColorStop(0.69, '#9C958A'); wall.addColorStop(1, '#8D867B');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.fillStyle = 'rgba(40,34,28,.35)'; ctx.filter = 'blur(8px)'; ctx.beginPath(); ctx.ellipse(250, 298, 110, 15, 0, 0, 7); ctx.fill(); ctx.restore();
  const red = ctx.createRadialGradient(200, 165, 10, 240, 205, 130);
  red.addColorStop(0, '#FF8A73'); red.addColorStop(0.35, '#E23A36'); red.addColorStop(1, '#9A1628');
  ctx.fillStyle = red; ctx.fill(new Path2D('M240 118c-26-24-92-22-108 40-15 60 26 138 70 142 16 2 26-8 38-8s22 10 38 8c44-4 85-82 70-142-16-62-82-64-108-40Z'));
  ctx.fillStyle = '#5B3A22'; ctx.fill(new Path2D('M236 120c-2-26 4-44 18-60l12 6c-12 16-16 32-14 54Z'));
  ctx.fillStyle = '#5E9A3C'; ctx.fill(new Path2D('M262 88c10-26 38-36 64-30-6 28-34 42-64 30Z'));
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(176, 162, 13, 26, 0.5, 0, 7); ctx.fill();
}
function drawBelow(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#6FB4DD'); sky.addColorStop(0.7, '#F7E3B8');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#FFF6D6'; ctx.beginPath(); ctx.arc(392, 78, 28, 0, 7); ctx.fill();
  ctx.fillStyle = '#82AC97'; ctx.fill(new Path2D('M0 230 90 140l70 74 60-56 110 90 70-50 90 70v80H0Z'));
  ctx.fillStyle = '#3F6B56'; ctx.fill(new Path2D('M0 270c120-40 240 0 480-26v116H0Z'));
}

export default function MaskLab({ learned }) {
  const view = useRef(null);
  const thumb = useRef(null);
  const store = useRef(null);
  const painting = useRef(null);
  const [target, setTarget] = useState('mask');
  const [color, setColor] = useState('black');
  const [size, setSize] = useState(54);
  const [soft, setSoft] = useState(100);
  const [score, setScore] = useState({ out: 0, keep: 100, gray: false });
  const [message, setMessage] = useState('검정 브러시로 사과 둘레의 회색 배경을 칠해 보세요. 뒤에 있던 풍경이 나와요.');
  const [spoiled, setSpoiled] = useState(false);

  const render = useCallback(() => {
    const { picture, mask, below, mix } = store.current;
    const m = mix.getContext('2d');
    m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H); m.drawImage(picture, 0, 0);
    // 마스크의 밝기를 투명도로 바꿔서 곱한다.
    const maskData = mask.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H);
    const shot = m.getImageData(0, 0, W, H);
    for (let i = 3; i < shot.data.length; i += 4) shot.data[i] = maskData.data[i - 1];
    m.putImageData(shot, 0, 0);
    const ctx = view.current.getContext('2d');
    ctx.drawImage(below, 0, 0); ctx.drawImage(mix, 0, 0);
    thumb.current.getContext('2d').drawImage(mask, 0, 0, 64, 48);
  }, []);

  const reset = useCallback(() => {
    const picture = layer(); drawPicture(picture.getContext('2d'));
    const below = layer(); drawBelow(below.getContext('2d'));
    const mask = layer(); const m = mask.getContext('2d', { willReadFrequently: true }); m.fillStyle = '#fff'; m.fillRect(0, 0, W, H);
    const subject = layer(); const s = subject.getContext('2d'); s.fillStyle = '#fff'; s.fill(apple());
    const inside = s.getImageData(0, 0, W, H).data;
    store.current = { picture, below, mask, mix: layer(), inside };
    setScore({ out: 0, keep: 100, gray: false }); setSpoiled(false); setTarget('mask'); setColor('black');
    setMessage('검정 브러시로 사과 둘레의 회색 배경을 칠해 보세요. 뒤에 있던 풍경이 나와요.');
    render();
  }, [render]);
  useEffect(() => { reset(); }, [reset]);

  const measure = () => {
    const { mask, inside } = store.current;
    const { data } = mask.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H);
    let out = 0; let outAll = 0; let keep = 0; let keepAll = 0; let gray = 0;
    for (let i = 0; i < data.length; i += 64) {
      const light = data[i] / 255;
      if (light > 0.15 && light < 0.85) gray += 1;
      if (inside[i + 3] > 128) { keepAll += 1; keep += light; } else { outAll += 1; out += 1 - light; }
    }
    const next = { out: Math.round((out / outAll) * 100), keep: Math.round((keep / keepAll) * 100), gray: gray / (outAll + keepAll) > 0.01 };
    setScore(next);
    if (next.keep < 80) setMessage('사과까지 가려졌어요. 흰색으로 바꿔 칠하면 그대로 돌아와요. 그래서 지우개보다 마스크를 써요.');
    else if (next.out < 85) setMessage(`배경이 ${next.out}% 가려졌어요. 브러시를 크게 하면 빨라요.`);
    else setMessage('배경이 거의 다 가려졌어요. 회색으로도 한 번 칠해 봐요. 반만 비쳐요.');
  };

  const point = (event) => { const box = view.current.getBoundingClientRect(); return [((event.clientX - box.left) / box.width) * W, ((event.clientY - box.top) / box.height) * H]; };
  const stroke = (from, to) => {
    const canvas = target === 'mask' ? store.current.mask : store.current.picture;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const tone = { black: 0, gray: 128, white: 255 }[color];
    ctx.strokeStyle = `rgb(${tone} ${tone} ${tone} / ${soft / 100})`; ctx.lineWidth = size; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(to[0] + 0.01, to[1]); ctx.stroke();
    render();
  };
  const down = (event) => {
    event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId);
    painting.current = point(event); stroke(painting.current, painting.current);
    if (target === 'picture') setSpoiled(true);
  };
  const drag = (event) => { if (!painting.current) return; const now = point(event); stroke(painting.current, now); painting.current = now; };
  const up = () => {
    if (!painting.current) return;
    painting.current = null;
    if (target === 'picture') setMessage('앗, 그림에 직접 칠해졌어요. 마스크 네모를 안 고르면 이렇게 돼요. 처음부터를 누르고 마스크를 골라요.');
    else measure();
  };

  return (
    <LabShell id="mask" goals={[['검정으로 배경 85% 가리기', score.out >= 85], ['사과는 남겨 두기', score.out >= 85 && score.keep >= 80 && !spoiled], ['회색으로 반만 비치게 칠해 보기', score.gray && score.out >= 85 && score.keep >= 80 && !spoiled]]} message={message} tone={spoiled || score.keep < 80 ? 'bad' : ''} learned={learned} onReset={reset}>
      <div className="app-window is-wide">
        <div className="app-canvas"><canvas ref={view} width={W} height={H} className="paint-canvas" onPointerDown={down} onPointerMove={drag} onPointerUp={up} onPointerCancel={up} role="img" aria-label="사과 사진 위에 브러시로 칠하는 화면" /></div>
        <div className="app-side">
          <p className="app-side-title">어디에 칠할까요?</p>
          <div className="target-pick" role="group" aria-label="칠할 곳">
            <button type="button" aria-pressed={target === 'picture'} onClick={() => setTarget('picture')}><span className="apple-thumb" aria-hidden="true" />그림</button>
            <button type="button" aria-pressed={target === 'mask'} onClick={() => setTarget('mask')}><canvas ref={thumb} width="64" height="48" aria-hidden="true" />마스크</button>
          </div>
          <p className="app-side-title">브러시 색</p>
          <div className="ink-pick" role="group" aria-label="브러시 색">{[['black', '검정', '가려요'], ['gray', '회색', '반만'], ['white', '흰색', '보여요']].map(([id, name, does]) => <button key={id} type="button" aria-pressed={color === id} onClick={() => setColor(id)}><i className={`ink-${id}`} aria-hidden="true" /><span>{name}<small>{does}</small></span></button>)}</div>
          <Slider label="브러시 크기" value={size} min={14} max={110} unit="px" onChange={setSize} />
          <Slider label="불투명도" value={soft} min={10} step={10} onChange={setSoft} />
        </div>
      </div>
    </LabShell>
  );
}
