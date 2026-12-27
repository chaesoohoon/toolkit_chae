import { useCallback } from 'react';
import useStoredSet from './useStoredSet.js';

const LAST = 'toolkit-last-lesson';

export default function useLessonProgress() {
  const { items, put, removeWhere } = useStoredSet('lesson-steps');
  const isDone = useCallback((id, step) => items.has(`${id}:${step}`), [items]);
  const countDone = useCallback((lesson) => lesson.steps.filter((_, step) => items.has(`${lesson.id}:${step}`)).length, [items]);
  const setDone = useCallback((id, step, on) => {
    put(`${id}:${step}`, on);
    try { window.localStorage.setItem(LAST, id); } catch { /* 이어서 하기만 안 뜬다 */ }
  }, [put]);
  const reset = useCallback((id) => removeWhere((key) => key.startsWith(`${id}:`)), [removeWhere]);
  return { items, isDone, countDone, setDone, reset };
}

export function readLastLesson() {
  try { return window.localStorage.getItem(LAST); } catch { return null; }
}
