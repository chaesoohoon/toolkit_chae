import { useCallback, useEffect, useState } from 'react';

function readStoredSet(key) {
  if (typeof window === 'undefined') return new Set();
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

// 로그인 없이 이 브라우저에만 저장한다. 저장이 막힌 브라우저에서는 화면을 떠날 때까지만 기억한다.
export default function useStoredSet(key) {
  const [items, setItems] = useState(() => readStoredSet(key));

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === key) setItems(readStoredSet(key));
    };
    const handleLocalUpdate = (event) => setItems(event.detail);

    window.addEventListener('storage', handleStorage);
    window.addEventListener(`toolkit:${key}`, handleLocalUpdate);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(`toolkit:${key}`, handleLocalUpdate);
    };
  }, [key]);

  const commit = useCallback((next) => {
    try {
      window.localStorage.setItem(key, JSON.stringify([...next]));
    } catch { /* 저장 공간이 막혀 있으면 화면 상태만 바꾼다 */ }
    setItems(next);
    window.dispatchEvent(new CustomEvent(`toolkit:${key}`, { detail: next }));
  }, [key]);

  const put = useCallback((id, on) => {
    const next = new Set(items);
    if (on) next.add(id);
    else next.delete(id);
    commit(next);
  }, [items, commit]);

  const toggle = useCallback((id) => put(id, !items.has(id)), [items, put]);
  const removeWhere = useCallback((test) => commit(new Set([...items].filter((id) => !test(id)))), [items, commit]);

  return { items, has: (id) => items.has(id), put, toggle, removeWhere };
}
