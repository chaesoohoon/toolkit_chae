import { useEffect, useState } from 'react';

const KEY = 'toolkit-os';
const EVENT = 'toolkit:os';

function detect() {
  if (typeof window === 'undefined') return 'win';
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved) return saved;
  } catch { /* 저장이 막힌 브라우저에서는 자동으로만 고른다 */ }
  return /Mac/.test(navigator.platform) ? 'mac' : 'win';
}

export function useOS() {
  const [os, setOs] = useState(detect);
  useEffect(() => {
    const sync = () => setOs(detect());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const change = (next) => {
    try { window.localStorage.setItem(KEY, next); } catch { /* 이번 화면에서만 바꾼다 */ }
    setOs(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return [os, change];
}

// Mac에서 이름만 바꾸면 다른 일이 일어나는 조합
const macCombos = { 'Shift+Delete': 'Alt+Delete', 'Ctrl+Space+드래그': 'Space+Ctrl+드래그', '한/영': '한/A' };
export const macNote = 'F9나 Home 같은 키는 fn과 함께 눌러요. Mac은 설정에 따라 조금 다를 수 있어요.';

const macNames = { Ctrl: '⌘ Command', Alt: '⌥ Option', Shift: '⇧ Shift', Enter: 'Return' };

export function splitKeys(combo) {
  if (combo === '+' || combo === '-' || / 와 /.test(combo)) return [combo];
  return combo.split(/\+(?=.)/);
}

export function Keys({ combo, os }) {
  const parts = splitKeys(os === 'mac' ? macCombos[combo] || combo : combo);
  return (
    <span className="keys">
      {parts.map((part, index) => (
        <span key={`${part}-${index}`} className="keys-part">
          {index > 0 && <span className="keys-plus" aria-hidden="true">+</span>}
          <kbd>{os === 'mac' ? macNames[part] || part : part}</kbd>
        </span>
      ))}
    </span>
  );
}

export function OsToggle({ os, onChange }) {
  return (
    <div className="os-toggle" role="group" aria-label="단축키 표시 방식">
      {[['win', 'Windows'], ['mac', 'Mac']].map(([id, label]) => (
        <button key={id} type="button" aria-pressed={os === id} onClick={() => onChange(id)}>{label}</button>
      ))}
    </div>
  );
}

// 설명 글 속의 Windows 키 이름을 Mac 이름과 조사에 맞게 바꾼다.
const macWords = [['Ctrl을', 'Command를'], ['Ctrl과', 'Command와'], ['Ctrl', 'Command'], ['Alt를', 'Option을'], ['Alt와', 'Option과'], ['Alt', 'Option']];
export const forOS = (text, os) => (os === 'mac' && text ? macWords.reduce((out, [from, to]) => out.split(from).join(to), text) : text);
