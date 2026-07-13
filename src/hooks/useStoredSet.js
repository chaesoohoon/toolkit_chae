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

export default function useStoredSet(key) {
  const [items, setItems] = useState(() => readStoredSet(key));

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === key) setItems(readStoredSet(key));
    };
    const handleLocalUpdate = () => setItems(readStoredSet(key));

    window.addEventListener('storage', handleStorage);
    window.addEventListener(`toolkit:${key}`, handleLocalUpdate);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(`toolkit:${key}`, handleLocalUpdate);
    };
  }, [key]);

  const toggle = useCallback(
    (id) => {
      setItems((current) => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        window.localStorage.setItem(key, JSON.stringify([...next]));
        window.dispatchEvent(new Event(`toolkit:${key}`));
        return next;
      });
    },
    [key],
  );

  return { items, has: (id) => items.has(id), toggle };
}
