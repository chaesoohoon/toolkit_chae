import { Download, ImagePlus } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { canvasBlob, makeZip, readPhoto, saveBlob } from '../../lib/files.js';
import { PRIVACY } from './PhotoSize.jsx';

const W = 1080;
const looks = [
  { id: 'ink', name: '먹과 라임', bg: '#222620', ink: '#FFFFFF', point: '#C9F451', sub: '#CFD4C7' },
  { id: 'paper', name: '종이와 빨강', bg: '#F4EFE1', ink: '#23201B', point: '#D43D2A', sub: '#5C554A' },
  { id: 'sky', name: '하늘과 남색', bg: '#CFE4F1', ink: '#13294B', point: '#13294B', sub: '#38506F' },
  { id: 'violet', name: '보라와 노랑', bg: '#4B3690', ink: '#FFFFFF', point: '#FFD84D', sub: '#D9D0F2' },
  { id: 'coral', name: '살구와 자두', bg: '#F6B7A6', ink: '#3A1226', point: '#8E1F4F', sub: '#5D2A3F' },
  { id: 'white', name: '흰색과 초록', bg: '#FFFFFF', ink: '#16241A', point: '#1F7A4D', sub: '#4C5C50' },
];
const example = '포토샵이 갑자기\n안 먹힐 때\n딱 세 가지만 봐요\n\n1. 레이어\n지금 고른 레이어가 맞나요?\n포토샵은 밝게 표시된 레이어에만 일해요.\n\n2. 선택영역\n작은 점선이 남아 있지 않나요?\nCtrl+D로 풀고 다시 해 봐요.\n\n3. 도구\n브러시인 줄 알았는데 지우개는 아닌가요?\nB를 눌러 확인해요.\n\n저장해 두고\n막힐 때 꺼내 봐요';
const KEY = 'toolkit-cardnews';
const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

export function splitCards(text) { return text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean).slice(0, 20).map((part) => { const lines = part.split('\n').map((line) => line.trim()); return { head: lines[0], body: lines.slice(1) }; }); }

// 낱말 단위로 줄을 바꾸고, 한 낱말이 너무 길 때만 글자에서 자른다.
function wrap(ctx, text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= max) { line = next; continue; }
    if (line) lines.push(line);
    line = '';
    for (const letter of word) { if (ctx.measureText(line + letter).width > max) { lines.push(line); line = ''; } line += letter; }
  }
  if (line) lines.push(line);
  return lines;
}

function paint(canvas, card, index, total, { look, H, photo, mark, align }) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const cover = index === 0;
  ctx.fillStyle = look.bg; ctx.fillRect(0, 0, W, H);
  let ink = look.ink; let sub = look.sub; let point = look.point;
  if (photo && cover) {
    const s = Math.max(W / photo.width, H / photo.height);
    ctx.drawImage(photo, (W - photo.width * s) / 2, (H - photo.height * s) / 2, photo.width * s, photo.height * s);
    const shade = ctx.createLinearGradient(0, H * 0.2, 0, H); shade.addColorStop(0, 'rgba(0,0,0,.05)'); shade.addColorStop(0.6, 'rgba(0,0,0,.62)'); shade.addColorStop(1, 'rgba(0,0,0,.82)');
    ctx.fillStyle = shade; ctx.fillRect(0, 0, W, H); ink = '#fff'; sub = '#F0F0F0'; if (['sky', 'paper', 'coral', 'white'].includes(look.id)) point = '#fff';
  }
  const pad = 96; const max = W - pad * 2; const x = align === 'center' ? W / 2 : pad;
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  const heads = cover ? [card.head, ...card.body] : [card.head];
  const bodies = cover ? [] : card.body;
  let headSize = cover ? 128 : 100; let bodySize = 58; let blocks; let height;
  // 글이 길면 넘치지 않을 때까지 글자를 줄인다.
  do {
    ctx.font = `850 ${headSize}px ${FONT}`;
    const headLines = heads.flatMap((line) => wrap(ctx, line, max));
    ctx.font = `500 ${bodySize}px ${FONT}`;
    const bodyLines = bodies.map((line) => wrap(ctx, line, max));
    height = headLines.length * headSize * 1.22 + (bodyLines.length ? 56 : 0) + bodyLines.reduce((sum, lines) => sum + lines.length * bodySize * 1.5 + 18, 0);
    blocks = { headLines, bodyLines };
    if (height > H - 330) { headSize *= 0.94; bodySize *= 0.96; }
  } while (height > H - 330 && headSize > 36);
  let y = cover ? H - 190 - height : Math.max(170, (H - height) / 2 - 20);
  ctx.fillStyle = point;
  if (cover) ctx.fillRect(align === 'center' ? W / 2 - 60 : pad, y - 48, 120, 14);
  ctx.fillStyle = ink; ctx.font = `850 ${headSize}px ${FONT}`;
  blocks.headLines.forEach((line, i) => {
    const num = !cover && i === 0 && line.match(/^(\d+[.)]?)\s*(.*)$/);
    y += headSize * 1.22;
    if (num && align === 'left') { ctx.fillStyle = point; ctx.fillText(num[1], x, y - headSize * 0.22); const gap = ctx.measureText(`${num[1]} `).width; ctx.fillStyle = ink; ctx.fillText(num[2], x + gap, y - headSize * 0.22); } else ctx.fillText(line, x, y - headSize * 0.22);
  });
  if (blocks.bodyLines.length) y += 56;
  ctx.font = `500 ${bodySize}px ${FONT}`; ctx.fillStyle = sub;
  blocks.bodyLines.forEach((lines) => { lines.forEach((line) => { y += bodySize * 1.5; ctx.fillText(line, x, y - bodySize * 0.4); }); y += 18; });
  ctx.font = `650 32px ${FONT}`; ctx.fillStyle = sub;
  ctx.textAlign = 'left'; if (mark) ctx.fillText(mark, pad, H - 84);
  ctx.textAlign = 'right'; ctx.fillText(`${index + 1} / ${total}`, W - pad, H - 84);
}

export default function CardNews() {
  const [text, setText] = useState(() => { try { return window.localStorage.getItem(KEY) || example; } catch { return example; } });
  const [look, setLook] = useState(looks[0]);
  const [H, setH] = useState(1350);
  const [align, setAlign] = useState('left');
  const [mark, setMark] = useState('');
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [fontReady, setFontReady] = useState(0);
  const box = useRef(null);
  const cards = useMemo(() => splitCards(text), [text]);

  useEffect(() => { try { window.localStorage.setItem(KEY, text); } catch { /* 이번 화면에서만 */ } }, [text]);
  // 글꼴 조각은 글자마다 나뉘어 있어서 쓸 글자를 먼저 불러온다.
  useEffect(() => {
    let live = true;
    const letters = `${text}${mark}0123456789/`;
    Promise.all([500, 650, 850].map((weight) => document.fonts.load(`${weight} 60px "Pretendard Variable"`, letters))).then(() => { if (live) setFontReady((v) => v + 1); }, () => {});
    return () => { live = false; };
  }, [text, mark]);
  useEffect(() => { box.current?.querySelectorAll('canvas').forEach((canvas, i) => { if (cards[i]) paint(canvas, cards[i], i, cards.length, { look, H, photo, mark, align }); }); }, [cards, look, H, photo, mark, align, fontReady]);

  const files = () => Promise.all([...box.current.querySelectorAll('canvas')].map(async (canvas, i) => ({ name: `카드뉴스_${String(i + 1).padStart(2, '0')}.png`, blob: await canvasBlob(canvas) })));
  const saveAll = async () => { setBusy('묶는 중이에요'); setError(''); try { await saveBlob(await makeZip(await files()), '카드뉴스.zip'); } catch { setError('저장하지 못했어요. 장 수를 줄여 다시 해 보세요.'); } setBusy(''); };
  const saveOne = async (index) => { const canvas = box.current.querySelectorAll('canvas')[index]; await saveBlob(await canvasBlob(canvas), `카드뉴스_${String(index + 1).padStart(2, '0')}.png`); };

  return (
    <div className="make-cards">
      <div className="make-grid is-text">
        <div>
          <label className="make-text">카드에 넣을 글<span>빈 줄에서 다음 장으로 넘어가요. 장마다 첫 줄이 제목이에요.</span><textarea value={text} onChange={(event) => setText(event.target.value)} rows={14} /></label>
          <div className="make-actions"><button type="button" className="btn-state" onClick={() => setText(example)}>보기 글 넣기</button><button type="button" className="btn-state" onClick={() => setText('')}>비우기</button></div>
        </div>
        <div className="make-panel">
          <h2>색</h2>
          <div className="look-pick" role="group" aria-label="색">{looks.map((item) => <button key={item.id} type="button" aria-pressed={look.id === item.id} style={{ background: item.bg, color: item.ink }} onClick={() => setLook(item)}><i style={{ background: item.point }} aria-hidden="true" />{item.name}</button>)}</div>
          <h2>모양</h2>
          <div className="seg is-light" role="group" aria-label="비율"><button type="button" aria-pressed={H === 1350} onClick={() => setH(1350)}>세로 4:5</button><button type="button" aria-pressed={H === 1080} onClick={() => setH(1080)}>정사각형</button></div>
          <div className="seg is-light" role="group" aria-label="글 맞추기"><button type="button" aria-pressed={align === 'left'} onClick={() => setAlign('left')}>왼쪽 맞춤</button><button type="button" aria-pressed={align === 'center'} onClick={() => setAlign('center')}>가운데 맞춤</button></div>
          <label className="make-line">계정 이름이나 내 이름<input value={mark} maxLength={24} placeholder="아래쪽에 작게 들어가요" onChange={(event) => setMark(event.target.value)} /></label>
          <div className="make-actions"><label className="btn-state add-more"><ImagePlus className="h-4 w-4" />{photo ? '표지 사진 바꾸기' : '표지에 사진 깔기'}<input type="file" accept="image/*" onChange={async (event) => { const [file] = event.target.files; event.target.value = ''; if (!file) return; setError(''); try { setPhoto((await readPhoto(file, 2000)).canvas); } catch { setError('이 사진은 열 수 없어요. JPG나 PNG로 바꿔 넣어요.'); } }} /></label>{photo && <button type="button" className="btn-state" onClick={() => setPhoto(null)}>사진 빼기</button>}</div>
          <div className="make-actions"><button type="button" className="btn-primary" disabled={!cards.length || Boolean(busy)} onClick={saveAll}><Download className="h-5 w-5" />{busy || `${cards.length}장 모두 저장`}</button></div>
          {error && <p className="make-error" role="alert">{error}</p>}
          <p className="make-privacy">{PRIVACY}</p>
        </div>
      </div>
      <ol className="card-strip" ref={box}>{cards.map((card, i) => <li key={i}><canvas role="img" aria-label={`${i + 1}장. ${card.head}`} style={{ aspectRatio: `${W} / ${H}` }} /><button type="button" onClick={() => saveOne(i)}><Download className="h-4 w-4" />{i + 1}장 저장</button></li>)}</ol>
      {!cards.length && <p className="make-help">글을 넣으면 여기에 카드가 나와요.</p>}
    </div>
  );
}
