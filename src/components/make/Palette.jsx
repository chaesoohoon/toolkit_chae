import { useEffect, useRef, useState } from 'react';
import CopyButton from '../CopyButton.jsx';
import { contrast, readPhotoColors, toHex } from '../../lib/colors.js';
import { readPhoto } from '../../lib/files.js';
import { FileDrop, PRIVACY, samplePhoto } from './PhotoSize.jsx';

export default function Palette() {
  const [photo, setPhoto] = useState(null);
  const [colors, setColors] = useState([]);
  const [spot, setSpot] = useState(null);
  const [error, setError] = useState('');
  const view = useRef(null);
  const use = (next) => { setPhoto(next); setColors(readPhotoColors(next.canvas)); setSpot(null); };
  const open = async ([file]) => { if (!file) return; setError(''); try { use(await readPhoto(file, 1000)); } catch { setError('이 사진은 열 수 없어요. JPG나 PNG로 바꿔 넣어요.'); } };
  useEffect(() => { if (!photo) return; const canvas = view.current; canvas.width = photo.canvas.width; canvas.height = photo.canvas.height; canvas.getContext('2d').drawImage(photo.canvas, 0, 0); }, [photo]);
  const pick = (event) => {
    const box = view.current.getBoundingClientRect();
    const x = Math.floor(((event.clientX - box.left) / box.width) * view.current.width); const y = Math.floor(((event.clientY - box.top) / box.height) * view.current.height);
    const data = photo.canvas.getContext('2d').getImageData(Math.max(0, x - 1), Math.max(0, y - 1), 3, 3).data;
    const sum = [0, 0, 0]; for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c += 1) sum[c] += data[i + c] / 9;
    setSpot(sum);
  };
  const row = (rgb, title) => {
    const white = contrast(rgb, [255, 255, 255]); const black = contrast(rgb, [34, 38, 32]);
    const best = white >= black ? '흰 글자' : '검은 글자';
    return <li key={title}><span className="swatch" style={{ background: toHex(rgb), color: white >= black ? '#fff' : '#222620' }}>가나다</span><div><b>{toHex(rgb)}</b><small>{title}</small><small>{best}가 잘 읽혀요. {Math.max(white, black) >= 4.5 ? '본문 글자도 괜찮아요.' : '큰 제목에만 써요.'}</small></div><CopyButton text={toHex(rgb)} label="복사" className="btn-outline" /></li>;
  };
  return (
    <div className="make-grid">
      <div className="make-view">
        {!photo ? <><FileDrop onFiles={open}><b>사진 고르기</b><span>마음에 드는 사진이나 포스터를 넣어요.</span></FileDrop><button type="button" className="btn-outline" onClick={() => use(samplePhoto())}>연습 사진으로 먼저 해 보기</button></>
          : <><canvas ref={view} className="pick-canvas" onPointerDown={pick} role="img" aria-label="사진. 누른 곳의 색을 알려줘요" /><p className="make-help">사진에서 원하는 곳을 누르면 그 색을 알려줘요.</p><label className="btn-state add-more">다른 사진 넣기<input type="file" accept="image/*" onChange={(event) => { open([...event.target.files]); event.target.value = ''; }} /></label></>}
        {error && <p className="make-error" role="alert">{error}</p>}
      </div>
      <div className="make-panel">
        <h2>{photo ? '이 사진의 색' : '사진을 넣으면 여기에 색이 나와요'}</h2>
        {spot && <ul className="color-list">{row(spot, '내가 누른 곳')}</ul>}
        {colors.length > 0 && <><ul className="color-list">{colors.map(({ rgb, share }) => row(rgb, `사진의 ${share}%쯤`))}</ul><CopyButton text={colors.map(({ rgb }) => toHex(rgb)).join(', ')} label="색 코드 모두 복사" /></>}
        <p className="make-help">배색이 어렵다면 넓은 색 하나, 글자 색 하나, 강조 색 하나. 세 가지만 골라 써요.</p>
        <p className="make-privacy">{PRIVACY}</p>
      </div>
    </div>
  );
}
