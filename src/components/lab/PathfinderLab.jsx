import { useState } from 'react';
import { HoldKey, LabShell, useHoldKey } from './Lab.jsx';

const pieces = {
  A: 'M50 180A150 150 0 0 1 350 180A75 75 0 0 0 200 180A75 75 0 0 0 50 180Z',
  B: 'M50 180A150 150 0 0 0 350 180A75 75 0 0 1 200 180A75 75 0 0 1 50 180Z',
  L1: 'M50 180A75 75 0 0 1 200 180Z', L2: 'M50 180A75 75 0 0 0 200 180Z',
  R1: 'M200 180A75 75 0 0 1 350 180Z', R2: 'M200 180A75 75 0 0 0 350 180Z',
};
const names = { A: '위쪽 큰 조각', B: '아래쪽 큰 조각', L1: '왼쪽 원 위 반쪽', L2: '왼쪽 원 아래 반쪽', R1: '오른쪽 원 위 반쪽', R2: '오른쪽 원 아래 반쪽' };
const topShape = 'M50 180A150 150 0 0 1 350 180A75 75 0 0 0 200 180A75 75 0 0 1 50 180Z';
const bottomShape = 'M50 180A150 150 0 0 0 350 180A75 75 0 0 0 200 180A75 75 0 0 1 50 180Z';
const same = (list, want) => list.length === want.length && want.every((id) => list.includes(id));

export default function PathfinderLab({ learned }) {
  const [cut, setCut] = useState(false);
  const [inside, setInside] = useState(false);
  const [picked, setPicked] = useState([]);
  const [merged, setMerged] = useState([]);
  const [shift, setShift] = useHoldKey('Shift');
  const [message, setMessage] = useState('원 세 개와 선 하나가 겹쳐 있어요. 나누기를 눌러 겹친 선을 따라 잘라요.');
  const [bad, setBad] = useState(false);
  const say = (text, wrong) => { setMessage(text); setBad(Boolean(wrong)); };
  const reset = () => { setCut(false); setInside(false); setPicked([]); setMerged([]); say('원 세 개와 선 하나가 겹쳐 있어요. 나누기를 눌러 겹친 선을 따라 잘라요.'); };

  const pick = (id) => {
    if (!cut) { say('아직 원 그대로예요. 나누기부터 눌러요.', true); return; }
    if (!inside) { say('조각이 그룹으로 묶여 있어서 통째로 잡혀요. 그룹 안으로 들어가기를 눌러요. 진짜 일러스트에서는 더블클릭이에요.', true); return; }
    if (!shift && picked.length > 0 && !picked.includes(id)) { setPicked([id]); say('앞에 고른 것이 풀렸어요. 여러 개를 고르려면 Shift를 누른 채 눌러요.', true); return; }
    const next = picked.includes(id) ? picked.filter((item) => item !== id) : [...picked, id];
    setPicked(next);
    say(`${next.length}개 골랐어요. ${merged.includes('top') ? '아래쪽 큰 조각과 오른쪽 원' : '위쪽 큰 조각과 왼쪽 원'} 두 반쪽을 모두 고르면 합쳐요.`);
  };
  const unite = () => {
    if (same(picked, ['A', 'L1', 'L2'])) { setMerged([...merged, 'top']); setPicked([]); say('안쪽 선이 사라지고 한 덩어리가 됐어요. 남은 조각 세 개도 골라 합쳐요.'); return; }
    if (same(picked, ['B', 'R1', 'R2'])) { setMerged([...merged, 'bottom']); setPicked([]); say('안쪽 선이 사라지고 한 덩어리가 됐어요. 남은 조각도 합쳐요.'); return; }
    if (picked.length < 2) { say('두 개 이상 골라야 합칠 수 있어요.', true); return; }
    say(picked.includes('L1') && picked.includes('R1') ? '왼쪽 원과 오른쪽 원을 같이 고르면 물결이 안 생겨요. 왼쪽 원은 위쪽과, 오른쪽 원은 아래쪽과 짝이에요.' : '이렇게 합치면 태극이 안 돼요. 위쪽 큰 조각, 왼쪽 원 위아래 반쪽. 이 세 개예요.', true);
  };
  const doneTop = merged.includes('top');
  const doneBottom = merged.includes('bottom');
  const left = Object.keys(pieces).filter((id) => !(doneTop && ['A', 'L1', 'L2'].includes(id)) && !(doneBottom && ['B', 'R1', 'R2'].includes(id)));

  return (
    <LabShell id="pathfinder" goals={[['나누기', cut], ['그룹 안으로 들어가기', inside], ['세 조각씩 골라 합치기', doneTop && doneBottom]]} message={message} tone={bad ? 'bad' : ''} learned={learned} onReset={reset}>
      <div className="app-window">
        <div className="app-canvas is-paper">
          <svg viewBox="0 0 400 360" role="group" aria-label="태극 만들기">
            {!cut && <g fill="#fff" fillOpacity=".001" stroke="#222620" strokeWidth="2.5" onClick={() => pick('A')}><circle cx="200" cy="180" r="150" /><circle cx="125" cy="180" r="75" /><circle cx="275" cy="180" r="75" /><path d="M24 180H376" /></g>}
            {cut && left.map((id) => <path key={id} d={pieces[id]} className="piece" tabIndex="0" role="button" aria-pressed={picked.includes(id)} aria-label={names[id]} fill={picked.includes(id) ? '#C9F451' : inside ? '#F2EEDF' : '#E2E4DA'} stroke={inside ? '#222620' : '#9aa190'} strokeWidth={picked.includes(id) ? 3 : 2} strokeDasharray={inside ? undefined : '5 4'} onClick={() => pick(id)} onDoubleClick={() => { if (!inside) { setInside(true); say('그룹 안으로 들어왔어요. Shift를 누르고 조각을 골라요.'); } }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(id); } }} />)}
            {doneTop && <path d={topShape} fill="#CD2E3A" />}
            {doneBottom && <path d={bottomShape} fill="#0F64CD" />}
          </svg>
        </div>
        <div className="app-side">
          <p className="app-side-title">패스파인더</p>
          <div className="app-buttons is-stack">
            <button type="button" disabled={cut} onClick={() => { setCut(true); say('여섯 조각으로 잘렸어요. 아직 그룹이라 점선으로 보여요. 안으로 들어가요.'); }}>나누기</button>
            <button type="button" disabled={!cut || inside} onClick={() => { setInside(true); say('그룹 안으로 들어왔어요. Shift를 누르고 조각을 골라요.'); }}>그룹 안으로 들어가기</button>
            <button type="button" disabled={!inside} onClick={unite}>합치기</button>
          </div>
          <HoldKey name="Shift" on={shift} onChange={setShift} />
          <p className="app-hint">태극기의 태극은 기울기와 색이 정해져 있어요. 여기서는 만드는 원리만 연습해요.</p>
        </div>
      </div>
    </LabShell>
  );
}
