import { useState } from 'react';
import Chips from './learn/Chips.jsx';

const LIMIT = 12;

// 분류가 많은 페이지에서는 앞의 것만 보여 주고 나머지는 펼친다.
export default function FilterTabs({ items, active, onChange }) {
  const [open, setOpen] = useState(false);
  const long = items.length > LIMIT + 3;
  const shown = !long || open ? items : items.slice(0, LIMIT);
  const list = shown.includes(active) || !items.includes(active) ? shown : [...shown, active];
  return (
    <div>
      <Chips items={list} active={active} onChange={onChange} label="분류 고르기" />
      {long && <button type="button" className="more-chips" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '분류 접기' : `분류 ${items.length - LIMIT}개 더 보기`}</button>}
    </div>
  );
}
