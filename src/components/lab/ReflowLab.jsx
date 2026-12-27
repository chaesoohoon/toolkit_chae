import { useState } from 'react';
import { LabShell, Scenery, Slider } from './Lab.jsx';

const text = '작은 마을 끝에 오래된 서점이 있었다. 주인은 비가 오는 날이면 문 앞에 우산 두 개를 내놓았다. 하나는 손님 것, 하나는 돌아오지 않은 사람의 것이었다. 마을 사람들은 그 이유를 묻지 않았다.';
const books = [['novel', '글이 대부분인 소설', 'flow'], ['picture', '그림 위에 글이 얹힌 그림책', 'fixed'], ['magazine', '사진과 글 배치가 중요한 잡지', 'fixed']];

export default function ReflowLab({ learned }) {
  const [size, setSize] = useState(100);
  const [big, setBig] = useState(false);
  const [answer, setAnswer] = useState({});
  const right = books.every(([id, , ok]) => answer[id] === ok);
  const wrong = books.find(([id, , ok]) => answer[id] && answer[id] !== ok);
  const change = (value) => { setSize(value); if (value >= 180) setBig(true); };
  return (
    <LabShell id="reflow" goals={[['글자를 180%까지 키워 보기', big], ['세 책에 맞는 방식 고르기', right]]} message={!big ? '슬라이더로 글자를 키워 보세요. 어느 쪽 글자가 커지나요?' : wrong ? (wrong[2] === 'flow' ? '소설은 독자가 글자를 키워 읽을 수 있어야 해요.' : `${wrong[1]}은 만든 모양 그대로 보여야 해요.`) : '왼쪽은 글자가 커지면서 줄이 다시 나뉘어요. 오른쪽은 쪽 전체가 그림 한 장처럼 그대로예요.'} tone={wrong ? 'bad' : ''} learned={learned} onReset={() => { setSize(100); setBig(false); setAnswer({}); }}>
      <div className="app-window is-stack">
        <div className="phones">
          <figure><figcaption>리플로우 가능</figcaption><div className="phone"><div className="phone-page" style={{ fontSize: `${(size / 100) * 0.86}rem` }}><b>비 오는 날의 서점</b><p>{text}</p></div></div></figure>
          <figure><figcaption>고정 레이아웃</figcaption><div className="phone"><svg viewBox="0 0 180 280" role="img" aria-label="그림 위에 글이 얹힌 고정된 쪽"><Scenery w={380} h={280} x={-120} id="reflow" /><rect y="196" width="180" height="84" fill="#1F3B33" /><text x="14" y="222" fill="#fff" fontSize="14" fontWeight="800">비 오는 날의 서점</text><text x="14" y="244" fill="#fff" fontSize="10">작은 마을 끝에 오래된</text><text x="14" y="260" fill="#fff" fontSize="10">서점이 있었다.</text></svg></div></figure>
        </div>
        <div className="app-side">
          <Slider label="전자책 앱의 글자 크기" value={size} min={80} max={220} step={10} onChange={change} />
          <p className="app-side-title">어떤 방식이 맞을까요?</p>
          <ul className="reflow-quiz">{books.map(([id, name]) => <li key={id}><span>{name}</span><div className="seg" role="group" aria-label={name}>{[['flow', '리플로우'], ['fixed', '고정']].map(([value, label]) => <button key={value} type="button" aria-pressed={answer[id] === value} onClick={() => setAnswer({ ...answer, [id]: value })}>{label}</button>)}</div></li>)}</ul>
        </div>
      </div>
    </LabShell>
  );
}
