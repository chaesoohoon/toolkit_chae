import { useState } from 'react';

const papers = [['A4', 210, 297], ['A5', 148, 210], ['엽서', 100, 148], ['명함', 90, 50], ['A3 포스터', 297, 420], ['정사각 책', 200, 200]];
const px = (mm, ppi) => Math.round((mm / 25.4) * ppi);
const num = (value, fallback = 0) => { const n = Number(value); return Number.isFinite(n) && n >= 0 ? n : fallback; };

export default function PrintSize() {
  const [mm, setMm] = useState({ w: '210', h: '297', bleed: '3', ppi: '300' });
  const [photo, setPhoto] = useState({ w: '1080', h: '1350' });
  const [book, setBook] = useState({ pages: '80', paper: '0.1' });
  const [w, h, bleed, ppi] = [num(mm.w), num(mm.h), num(mm.bleed), num(mm.ppi, 300) || 300];
  const full = (value) => Math.round((value + bleed * 2) * 10) / 10;
  const cm = (pixels, at) => ((pixels / at) * 2.54).toFixed(1);
  const field = (label, value, onChange, props) => <label>{label}<input type="number" inputMode="decimal" min="0" value={value} onChange={(event) => onChange(event.target.value)} {...props} /></label>;
  const readFile = async (event) => { const [file] = event.target.files; event.target.value = ''; if (!file) return; const url = URL.createObjectURL(file); const image = new Image(); image.src = url; try { await image.decode(); setPhoto({ w: String(image.naturalWidth), h: String(image.naturalHeight) }); } catch { /* 못 읽는 사진이면 숫자를 직접 적는다 */ } URL.revokeObjectURL(url); };
  return (
    <div className="calc-list">
      <section>
        <h2>이 크기로 뽑으려면 몇 픽셀이어야 할까요?</h2>
        <div className="paper-pick" role="group" aria-label="자주 쓰는 크기">{papers.map(([name, pw, ph]) => <button key={name} type="button" aria-pressed={w === pw && h === ph} onClick={() => setMm({ ...mm, w: String(pw), h: String(ph) })}>{name}</button>)}</div>
        <div className="calc-inputs">{field('너비 mm', mm.w, (v) => setMm({ ...mm, w: v }))}{field('높이 mm', mm.h, (v) => setMm({ ...mm, h: v }))}{field('도련 mm (한쪽)', mm.bleed, (v) => setMm({ ...mm, bleed: v }))}{field('해상도 ppi', mm.ppi, (v) => setMm({ ...mm, ppi: v }))}</div>
        <p className="calc-answer"><b>{px(w, ppi).toLocaleString()} x {px(h, ppi).toLocaleString()} 픽셀</b><span>도련까지 넣으면 {px(w + bleed * 2, ppi).toLocaleString()} x {px(h + bleed * 2, ppi).toLocaleString()} 픽셀이에요.</span></p>
        {bleed > 0 && <ul className="print-how"><li><b>인디자인, 일러스트</b>새 문서 크기는 {w} x {h}mm 그대로, 도련 칸에 {bleed}mm를 넣어요.</li><li><b>포토샵</b>도련 칸이 없으니 캔버스를 {full(w)} x {full(h)}mm로 만들어요.</li></ul>}
        <p className="make-help">가까이서 보는 인쇄물은 보통 300ppi로 맞춰요. 멀리서 보는 큰 현수막은 더 낮아도 돼요. 인쇄소가 알려 준 값이 있으면 그 값을 넣어요.</p>
      </section>
      <section>
        <h2>이 사진, 어디까지 크게 뽑아도 될까요?</h2>
        <div className="calc-inputs">{field('사진 너비 픽셀', photo.w, (v) => setPhoto({ ...photo, w: v }))}{field('사진 높이 픽셀', photo.h, (v) => setPhoto({ ...photo, h: v }))}<label className="btn-state add-more">사진 넣어 알아보기<input type="file" accept="image/*" onChange={readFile} /></label></div>
        <p className="calc-answer"><b>{cm(num(photo.w), 300)} x {cm(num(photo.h), 300)}cm까지 또렷해요</b><span>벽에 붙이고 한 걸음 떨어져 볼 것이면 {cm(num(photo.w), 150)} x {cm(num(photo.h), 150)}cm까지도 쓸 만해요.</span></p>
      </section>
      <section>
        <h2>책등은 몇 mm일까요?</h2>
        <div className="calc-inputs">{field('전체 쪽수', book.pages, (v) => setBook({ ...book, pages: v }))}{field('종이 한 장 두께 mm', book.paper, (v) => setBook({ ...book, paper: v }), { step: '0.01' })}</div>
        <p className="calc-answer"><b>{((num(book.pages) / 2) * num(book.paper)).toFixed(1)}mm쯤</b><span>종이 한 장은 앞뒤 두 쪽이라 쪽수를 2로 나눠요.</span></p>
        <p className="make-help">0.1mm는 보기로 넣은 값이에요. 종이마다 두께가 다르니 최종 숫자는 부크크나 인쇄소의 책등 계산기를 꼭 따라요.</p>
      </section>
    </div>
  );
}
