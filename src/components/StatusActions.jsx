import { Bookmark, CheckCircle2 } from 'lucide-react';
import useStoredSet from '../hooks/useStoredSet.js';

export default function StatusActions({ contentKey, allowComplete = true, compact = false }) {
  const favorites = useStoredSet('favorites');
  const completed = useStoredSet('completed');
  const isFavorite = favorites.has(contentKey);
  const isComplete = completed.has(contentKey);

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? '' : 'mt-6'}`} aria-label="학습 상태">
      <button
        type="button"
        className={isFavorite ? 'btn-state-active' : 'btn-state'}
        onClick={() => favorites.toggle(contentKey)}
        aria-pressed={isFavorite}
      >
        <Bookmark className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
        {isFavorite ? '즐겨찾기됨' : '즐겨찾기'}
      </button>
      {allowComplete && (
        <button
          type="button"
          className={isComplete ? 'btn-state-active' : 'btn-state'}
          onClick={() => completed.toggle(contentKey)}
          aria-pressed={isComplete}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isComplete ? '학습 완료' : '완료 표시'}
        </button>
      )}
    </div>
  );
}
