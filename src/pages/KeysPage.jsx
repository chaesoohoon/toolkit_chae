import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import KeyQuiz, { mix } from '../components/KeyQuiz.jsx';
import { OsToggle, useOS } from '../components/learn/Keys.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { decks } from '../data/keyDeck.js';

export const hasKeyboard = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function KeysPage() {
  const [params, setParams] = useSearchParams();
  const [os, setOs] = useOS();
  const [press, setPress] = useState(hasKeyboard);
  const [round, setRound] = useState(0);
  const deck = decks.find((item) => item.id === params.get('set')) || decks[0];
  // round가 바뀔 때마다 새로 섞는다.
  const rows = useMemo(() => mix(deck.rows).slice(0, 10), [deck, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [over, setOver] = useState(false);
  const start = () => { setOver(false); setRound(round + 1); };
  return (
    <div className="page-shell narrow-shell">
      <PageMeta title="단축키 연습" description="포토샵, 일러스트, 인디자인, 프리미어, 애프터이펙트 단축키를 진짜 키보드로 눌러 외워요." />
      <PageHead title="단축키 연습" aside={<OsToggle os={os} onChange={setOs} />}>열 문제씩 풀어요. 틀린 것은 뒤에서 다시 나와요. 브라우저가 가로채는 키는 보기에서 골라요.</PageHead>
      <div className="chips" role="group" aria-label="프로그램">{decks.map((item) => <button key={item.id} type="button" aria-pressed={item.id === deck.id} onClick={() => { setParams({ set: item.id }, { replace: true, preventScrollReset: true }); setOver(false); }}>{item.name}</button>)}</div>
      <label className="press-toggle"><input type="checkbox" checked={press} onChange={(event) => setPress(event.target.checked)} />키보드로 직접 누르기</label>
      <KeyQuiz key={`${deck.id}-${round}-${press}`} rows={rows} pool={deck.rows} os={os} canPress={press} onFinish={() => setOver(true)} />
      {over && <button type="button" className="btn-primary mt-4" onClick={start}>새로 열 문제 풀기</button>}
      <p className="lab-note"><Link className="text-link" to="/cheatsheet">한 장 표로 모아 보기</Link></p>
    </div>
  );
}
