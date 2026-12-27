import { Download, ImagePlus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { canvasBlob, makeZip, readPhoto, saveBlob } from '../../lib/files.js';

const sizes = [['인스타 세로', 1080, 1350], ['정사각형', 1080, 1080], ['쇼츠, 릴스', 1080, 1920], ['유튜브 썸네일', 1280, 720], ['블로그 가로', 1200, 800], ['A4 인쇄', 2480, 3508]];
export const PRIVACY = '고른 파일은 이 브라우저 안에서만 다뤄요. 어디에도 올라가지 않아요.';

function draw(canvas, photo, w, h, scale = 1) {
  canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  const { width: pw, height: ph } = photo.canvas;
  ctx.fillStyle = photo.fit === 'whole' ? photo.pad : '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const s = (photo.fit === 'whole' ? Math.min(w / pw, h / ph) : Math.max(w / pw, h / ph) * photo.zoom) * scale;
  const dw = pw * s; const dh = ph * s;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(photo.canvas, (canvas.width - dw) * photo.x, (canvas.height - dh) * photo.y, dw, dh);
}

export function FileDrop({ onFiles, accept = 'image/*', multiple, children }) {
  const [over, setOver] = useState(false);
  return (
    <label className={`file-drop ${over ? 'is-over' : ''}`} onDragOver={(event) => { event.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(event) => { event.preventDefault(); setOver(false); onFiles([...event.dataTransfer.files]); }}>
      <ImagePlus className="h-7 w-7" aria-hidden="true" />{children}
      <input type="file" accept={accept} multiple={multiple} onChange={(event) => { onFiles([...event.target.files]); event.target.value = ''; }} />
    </label>
  );
}

// 쓰기 전에 어떤 도구인지 해 볼 수 있게 그려 주는 연습용 사진
export function samplePhoto() {
  const canvas = document.createElement('canvas'); canvas.width = 1800; canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 1200); sky.addColorStop(0, '#5FA8D3'); sky.addColorStop(0.65, '#F8DDB0'); ctx.fillStyle = sky; ctx.fillRect(0, 0, 1800, 1200);
  ctx.fillStyle = '#FFF4CF'; ctx.beginPath(); ctx.arc(1240, 380, 120, 0, 7); ctx.fill();
  ctx.fillStyle = '#7DA598'; ctx.fill(new Path2D('M0 800 380 400l260 260 220-190 420 380 240-180 280 230v400H0Z'));
  ctx.fillStyle = '#E4573D'; ctx.fill(new Path2D('M620 900h330l-60 120H690Z')); ctx.fillStyle = '#FFF9EC'; ctx.fill(new Path2D('M780 520v360H620Zm30 60v300h140Z'));
  ctx.fillStyle = '#2C6E8F'; ctx.fill(new Path2D('M0 980c300-60 600 50 900 10s600-40 900 10v200H0Z'));
  return { canvas, width: 1800, height: 1200, name: '연습사진' };
}

export default function PhotoSize() {
  const [photos, setPhotos] = useState([]);
  const [now, setNow] = useState(0);
  const [size, setSize] = useState(sizes[0]);
  const [own, setOwn] = useState({ w: 1000, h: 1000 });
  const [type, setType] = useState('image/jpeg');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const view = useRef(null);
  const drag = useRef(null);
  const [w, h] = size[0] === '직접' ? [own.w, own.h] : [size[1], size[2]];
  const photo = photos[now];
  const ready = w >= 16 && h >= 16 && w <= 5000 && h <= 5000;

  const add = async (files) => {
    setError('');
    const good = [];
    for (const file of files.slice(0, 20)) {
      try { good.push({ ...(await readPhoto(file)), x: 0.5, y: 0.5, zoom: 1, fit: 'fill', pad: '#FFFFFF' }); } catch { setError(`${file.name}은 이 브라우저에서 열 수 없어요. 아이폰 HEIC 사진이면 JPG로 바꾼 뒤 넣어요.`); }
    }
    setPhotos((list) => [...list, ...good]);
    if (good.length) setNow(photos.length);
  };
  const edit = useCallback((part) => setPhotos((list) => list.map((item, i) => (i === now ? { ...item, ...part } : item))), [now]);
  useEffect(() => { if (photo && view.current && ready) draw(view.current, photo, w, h, Math.min(1, 900 / Math.max(w, h))); }, [photo, w, h, ready]);

  const move = (event) => {
    if (!drag.current || photo.fit === 'whole') return;
    const box = view.current.getBoundingClientRect();
    const s = Math.max(w / photo.canvas.width, h / photo.canvas.height) * photo.zoom;
    const spareX = photo.canvas.width * s - w; const spareY = photo.canvas.height * s - h;
    const dx = ((event.clientX - drag.current[0]) / box.width) * w; const dy = ((event.clientY - drag.current[1]) / box.height) * h;
    drag.current = [event.clientX, event.clientY];
    const hold = (value) => Math.max(0, Math.min(1, value));
    edit({ x: spareX > 1 ? hold(photo.x - dx / spareX) : 0.5, y: spareY > 1 ? hold(photo.y - dy / spareY) : 0.5 });
  };
  const make = async (item) => { const canvas = document.createElement('canvas'); draw(canvas, item, w, h); return { name: `${item.name}_${w}x${h}.${type === 'image/png' ? 'png' : 'jpg'}`, blob: await canvasBlob(canvas, type) }; };
  const save = async (all) => {
    setBusy(all ? '묶는 중이에요' : '저장하는 중이에요'); setError('');
    try {
      if (all) { const files = []; for (const [i, item] of photos.entries()) { const file = await make(item); files.push({ ...file, name: `${String(i + 1).padStart(2, '0')}_${file.name}` }); } await saveBlob(await makeZip(files), `사진_${w}x${h}.zip`); } else { const file = await make(photo); await saveBlob(file.blob, file.name); }
    } catch { setError('저장하지 못했어요. 크기를 줄이거나 사진 수를 나눠 다시 해 보세요.'); }
    setBusy('');
  };
  const small = photo && photo.fit !== 'whole' && Math.max(w / photo.width, h / photo.height) * photo.zoom > 1.3;

  return (
    <div className="make-grid">
      <div className="make-view">
        {!photo ? <><FileDrop multiple onFiles={add}><b>사진 고르기</b><span>여러 장을 한꺼번에 골라도 돼요. PC는 끌어다 놓아도 돼요.</span></FileDrop><button type="button" className="btn-outline" onClick={() => { setPhotos([{ ...samplePhoto(), x: 0.5, y: 0.5, zoom: 1, fit: 'fill', pad: '#FFFFFF' }]); setNow(0); }}>연습 사진으로 먼저 해 보기</button></>
          : <>
            <div className="crop-stage"><canvas ref={view} className={photo.fit === 'whole' ? '' : 'can-drag'} style={{ aspectRatio: `${w} / ${h}` }} role="img" aria-label="잘릴 모습. 끌어서 위치를 옮겨요" onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); drag.current = [event.clientX, event.clientY]; }} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} /></div>
            {photo.fit !== 'whole' && <p className="make-help">그림을 끌어서 남길 곳을 정해요.</p>}
            {photos.length > 1 && <div className="photo-strip" role="group" aria-label="고른 사진">{photos.map((item, i) => <button key={`${item.name}-${i}`} type="button" aria-pressed={i === now} onClick={() => setNow(i)}>{i + 1}. {item.name}</button>)}</div>}
          </>}
        {error && <p className="make-error" role="alert">{error}</p>}
      </div>
      <div className="make-panel">
        <h2>크기</h2>
        <div className="size-pick" role="group" aria-label="크기">{sizes.map((item) => <button key={item[0]} type="button" aria-pressed={size[0] === item[0]} onClick={() => setSize(item)}><i style={{ aspectRatio: `${item[1]} / ${item[2]}` }} aria-hidden="true" /><span>{item[0]}<small>{item[1]} x {item[2]}</small></span></button>)}<button type="button" aria-pressed={size[0] === '직접'} onClick={() => setSize(['직접'])}><i aria-hidden="true" style={{ aspectRatio: '1' }} /><span>직접 적기<small>원하는 숫자</small></span></button></div>
        {size[0] === '직접' && <div className="two-inputs"><label>너비(픽셀)<input type="number" min="16" max="5000" value={own.w} onChange={(event) => setOwn({ ...own, w: Number(event.target.value) })} /></label><label>높이(픽셀)<input type="number" min="16" max="5000" value={own.h} onChange={(event) => setOwn({ ...own, h: Number(event.target.value) })} /></label></div>}
        {!ready && <p className="make-error">16에서 5000 사이 숫자를 적어요.</p>}
        {photo && <>
          <h2>맞추는 방법</h2>
          <div className="seg is-light" role="group" aria-label="맞추는 방법"><button type="button" aria-pressed={photo.fit === 'fill'} onClick={() => edit({ fit: 'fill' })}>꽉 채우고 자르기</button><button type="button" aria-pressed={photo.fit === 'whole'} onClick={() => edit({ fit: 'whole' })}>안 자르고 여백 넣기</button></div>
          {photo.fit === 'fill' ? <label className="lab-slider is-light"><span>확대<b>{Math.round(photo.zoom * 100)}%</b></span><input type="range" min="1" max="3" step="0.05" value={photo.zoom} onChange={(event) => edit({ zoom: Number(event.target.value) })} /></label> : <label className="color-input">여백 색<input type="color" value={photo.pad} onChange={(event) => edit({ pad: event.target.value })} /></label>}
          {small && <p className="make-warn">원본({photo.width} x {photo.height})보다 크게 늘려야 해서 흐릿할 수 있어요.</p>}
          <h2>저장</h2>
          <div className="seg is-light" role="group" aria-label="파일 형식"><button type="button" aria-pressed={type === 'image/jpeg'} onClick={() => setType('image/jpeg')}>JPG 사진</button><button type="button" aria-pressed={type === 'image/png'} onClick={() => setType('image/png')}>PNG 글자, 도형</button></div>
          <div className="make-actions"><button type="button" className="btn-primary" disabled={Boolean(busy) || !ready} onClick={() => save(false)}><Download className="h-5 w-5" />{busy || '이 사진 저장'}</button>{photos.length > 1 && <button type="button" className="btn-outline" disabled={Boolean(busy) || !ready} onClick={() => save(true)}>{photos.length}장 모두 ZIP으로</button>}</div>
          <div className="make-actions"><label className="btn-state add-more">사진 더 넣기<input type="file" accept="image/*" multiple onChange={(event) => { add([...event.target.files]); event.target.value = ''; }} /></label><button type="button" className="btn-state" onClick={() => { setPhotos(photos.filter((_, i) => i !== now)); setNow(Math.max(0, now - 1)); }}><Trash2 className="h-4 w-4" />이 사진 빼기</button></div>
        </>}
        <p className="make-privacy">{PRIVACY}</p>
      </div>
    </div>
  );
}
