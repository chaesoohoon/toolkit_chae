import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const STORE = 'toolkit-scroll';

function readPositions() {
  try { return new Map(JSON.parse(window.sessionStorage.getItem(STORE) || '[]')); } catch { return new Map(); }
}

// 새 화면은 맨 위에서, 뒤로 가기는 보던 자리에서 시작한다.
export default function ScrollManager() {
  const location = useLocation();
  const { pathname, hash } = location;
  // 주소를 직접 열면 키가 모두 'default'라서 화면마다 따로 기억한다.
  const key = location.key === 'default' ? `default${pathname}` : location.key;
  const type = useNavigationType();
  const positions = useRef(null);
  const current = useRef(key);
  if (!positions.current) positions.current = readPositions();

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const remember = () => positions.current.set(current.current, window.scrollY);
    const save = () => {
      try { window.sessionStorage.setItem(STORE, JSON.stringify([...positions.current].slice(-50))); } catch { /* 새로 고치면 맨 위로 간다 */ }
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('pagehide', save);
    };
  }, []);

  useEffect(() => {
    const target = type === 'POP' ? positions.current.get(key) || 0 : 0;
    current.current = key;
    if (hash && !target) return undefined;
    if (!target) {
      if (type !== 'REPLACE') window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    // 화면이 다 그려져 그 자리까지 내려갈 수 있을 때까지 잠깐 기다린다.
    let frame;
    const started = performance.now();
    const restore = () => {
      const ready = document.documentElement.scrollHeight - window.innerHeight >= target;
      if (ready || performance.now() - started > 1500) window.scrollTo({ top: target, behavior: 'instant' });
      else frame = requestAnimationFrame(restore);
    };
    frame = requestAnimationFrame(restore);
    return () => cancelAnimationFrame(frame);
  }, [key, pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
