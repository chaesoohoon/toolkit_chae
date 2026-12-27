import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { decks } from '../data/keyDeck.js';
import { hasKeyboard } from '../pages/KeysPage.jsx';
import KeyQuiz, { mix, seeded } from './KeyQuiz.jsx';
import { useOS } from './learn/Keys.jsx';

const KEY = 'toolkit-daily';
const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const read = () => { try { return JSON.parse(window.localStorage.getItem(KEY)) || {}; } catch { return {}; } };

// 날짜로 섞어서 하루에 세 문제. 모두에게 같은 문제가 나온다.
export default function DailyKeys() {
  const [os] = useOS();
  const day = today();
  const [saved, setSaved] = useState(read);
  const [again, setAgain] = useState(false);
  const pool = useMemo(() => decks.filter((deck) => deck.id !== 'starter').flatMap((deck) => deck.rows), []);
  const rows = useMemo(() => mix(pool, seeded(day)).slice(0, 3), [pool, day]);
  const done = saved.day === day && !again;
  const finish = () => { const next = saved.day === day ? saved : { day, count: (saved.count || 0) + 1 }; try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* 이번 화면에서만 */ } setSaved(next); };
  return (
    <section className="daily" aria-labelledby="daily-title">
      <div><h2 id="daily-title">오늘의 단축키 3개</h2><p>하루 세 개, 날마다 바뀌어요.{saved.count > 0 && ` 지금까지 ${saved.count}일 했어요.`}</p><Link className="btn-outline" to="/keys">프로그램별로 더 연습하기</Link></div>
      {done && !again ? <div className="quiz is-end"><p><b>오늘 것은 다 했어요.</b> 내일 또 바뀌어요.</p><ul>{rows.map(([combo, what, program]) => <li key={combo + what}><span>{program}, {what}</span></li>)}</ul><button type="button" className="btn-state" onClick={() => setAgain(true)}>한 번 더 풀기</button></div>
        : <KeyQuiz key={again} rows={rows} pool={pool} os={os} canPress={false} onFinish={finish} compact />}
    </section>
  );
}
