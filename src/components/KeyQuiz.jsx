import { Check, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Keys, splitKeys } from './learn/Keys.jsx';

const codes = { '[': 'BracketLeft', ']': 'BracketRight', ';': 'Semicolon', '\\': 'Backslash', '-': 'Minus', '+': 'Equal', Space: 'Space', Delete: 'Delete', Enter: 'Enter', Esc: 'Escape', 0: 'Digit0', 1: 'Digit1', 2: 'Digit2', 5: 'Digit5' };
const codeOf = (key) => codes[key] || (/^[A-Z]$/.test(key) ? `Key${key}` : /^F\d+$/.test(key) ? key : null);
// 브라우저나 윈도우가 먼저 가져가는 조합은 누르지 않고 고르게 한다.
const taken = new Set(['Ctrl+N', 'Ctrl+T', 'Ctrl+W', 'Ctrl+Shift+N', 'Ctrl+Shift+I', 'Ctrl+Shift+T', 'Ctrl+Shift+W', 'Tab', 'F', 'Esc', 'F11', 'F12', 'F5', 'F3', 'Shift+F3', 'Ctrl+Shift+Delete', 'Ctrl+Shift+F9', 'Ctrl+Shift+O', 'Ctrl+Shift+G', 'Ctrl+Shift+B', 'Shift+F11']);
const macTaken = new Set(['Ctrl+H', 'Ctrl+M', 'Ctrl+Q', 'Ctrl+Alt+H']);
export function pressable(combo, os) {
  if (taken.has(combo) || (os === 'mac' && (macTaken.has(combo) || combo.includes('Delete')))) return false;
  const parts = splitKeys(combo);
  return parts.slice(0, -1).every((part) => ['Ctrl', 'Shift', 'Alt'].includes(part)) && Boolean(codeOf(parts[parts.length - 1]));
}
function hits(event, combo, os) {
  const parts = splitKeys(combo);
  const want = (key) => parts.slice(0, -1).includes(key);
  const ctrl = os === 'mac' ? event.metaKey : event.ctrlKey;
  return event.code === codeOf(parts[parts.length - 1]) && ctrl === want('Ctrl') && event.shiftKey === want('Shift') && event.altKey === want('Alt');
}
const pressedName = (event) => [event.ctrlKey && 'Ctrl', event.metaKey && 'Command', event.altKey && 'Alt', event.shiftKey && 'Shift', event.code.replace(/^Key|^Digit/, '').replace('BracketLeft', '[').replace('BracketRight', ']')].filter(Boolean).join(' + ');

export function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
export const mix = (list, random = Math.random) => { const out = [...list]; for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };

// rows: [단축키, 뜻, 프로그램]. pool은 고르기의 틀린 보기를 만들 때 쓴다.
export default function KeyQuiz({ rows, pool, os, canPress, onFinish, compact }) {
  const [queue, setQueue] = useState(rows);
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [tried, setTried] = useState('');
  const [state, setState] = useState('ask');
  const [missed, setMissed] = useState([]);
  const timer = useRef(0);
  const row = queue[at];
  const pressing = row && canPress && pressable(row[0], os);
  const options = useMemo(() => { if (!row) return []; const near = pool.filter(([combo, , program]) => program === row[2] && combo !== row[0]); const from = new Set(near.map(([combo]) => combo)).size >= 3 ? near : pool.filter(([combo]) => combo !== row[0]); const others = mix([...new Set(from.map(([combo]) => combo))]).slice(0, 3); return mix([row[0], ...others]); }, [row, pool]);

  // 틀린 문제는 뒤에 다시 넣되, 끝없이 늘지 않게 세 번까지만 낸다.
  const comesBack = row && queue.filter((one) => one === row).length < 3;
  const next = (missedIt) => {
    window.clearTimeout(timer.current);
    const again = missedIt && comesBack;
    if (again) setQueue((list) => [...list, row]);
    setWrong(0); setTried(''); setState('ask');
    const last = at + 1 >= queue.length + (again ? 1 : 0);
    setAt(at + 1);
    if (last) onFinish?.(missed.length);
  };
  const right = () => { setState('ok'); timer.current = window.setTimeout(() => next(false), 850); };
  const miss = (what) => { setTried(what); setWrong(wrong + 1); if (!missed.includes(row)) setMissed([...missed, row]); if (!pressing || wrong >= 1) setState('show'); };
  const live = useRef(null); live.current = { row, pressing, state, right, miss };

  useEffect(() => {
    const down = (event) => {
      const now = live.current;
      if (!now.pressing || now.state !== 'ask' || event.repeat || event.target.closest('input, textarea, select')) return;
      if (/^(Control|Meta|Shift|Alt)/.test(event.key) || /^(Control|Meta|Shift|Alt)/.test(event.code) || event.code === 'Lang1' || event.key === 'HangulMode') return;
      if (event.code === 'Tab' || event.code === 'F5') return;
      if ((event.code === 'Enter' || event.code === 'Space') && event.target.closest('button, a, summary')) return;
      event.preventDefault();
      if (hits(event, now.row[0], os)) now.right(); else now.miss(pressedName(event));
    };
    window.addEventListener('keydown', down);
    return () => { window.removeEventListener('keydown', down); };
  }, [os]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!row) {
    const good = rows.length - missed.length;
    return <div className="quiz is-end" role="status"><p className="big-score">{good}<small>/{rows.length}</small></p><p><b>{good === rows.length ? '한 번에 다 맞혔어요.' : '끝까지 풀었어요.'}</b>{missed.length > 0 && ' 이것만 한 번 더 봐요.'}</p>{missed.length > 0 && <ul>{missed.map(([combo, what]) => <li key={combo + what}><Keys combo={combo} os={os} /><span>{what}</span></li>)}</ul>}</div>;
  }
  return (
    <div className={`quiz ${compact ? 'is-compact' : ''} is-${state}`}>
      <p className="quiz-count">{at + 1} / {queue.length}<span>{row[2]}</span></p>
      <p className="quiz-ask">{row[1]}</p>
      {state === 'ok' ? <div className="quiz-reveal" role="status"><Keys combo={row[0]} os={os} /><b><Check className="h-5 w-5" />맞아요</b></div>
        : state === 'show' ? <div className="quiz-reveal" role="status"><p>{tried && pressing ? `${tried}를 눌렀어요. ` : ''}답은 이거예요.</p><Keys combo={row[0]} os={os} /><button type="button" className="btn-primary" autoFocus onClick={() => next(true)}>{comesBack ? '외웠어요. 뒤에서 다시 나와요' : '다음 문제'}</button></div>
          : pressing ? <div className="quiz-press"><p>{tried ? `${tried}는 아니에요. 한 번 더 눌러 봐요.` : '키보드에서 직접 눌러 보세요.'}</p><button type="button" className="btn-state" onClick={() => { setMissed(missed.includes(row) ? missed : [...missed, row]); setState('show'); }}>모르겠어요</button></div>
            : <div className="quiz-options">{options.map((combo) => <button key={combo} type="button" onClick={() => (combo === row[0] ? right() : miss(combo))}><Keys combo={combo} os={os} /></button>)}</div>}
      {!compact && at > 0 && <button type="button" className="quiz-restart" onClick={() => { setQueue(mix(rows)); setAt(0); setWrong(0); setTried(''); setMissed([]); setState('ask'); }}><RotateCcw className="h-4 w-4" />처음부터</button>}
    </div>
  );
}
