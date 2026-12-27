// 목록용 카드. 자세한 설명은 상세 페이지에 두고, 고르는 데 필요한 것만 보여 준다.
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import useStoredSet from '../hooks/useStoredSet.js';

export default function InfoCard({ to, icon, title, sub, summary, meta = [], flag, contentKey, children }) {
  const favorites = useStoredSet('favorites');
  const saved = favorites.has(contentKey);
  return (
    <article className="info-card">
      <div className="info-card-top">
        <span className="info-icon" aria-hidden="true">{icon}</span>
        <div className="min-w-0 flex-1"><h3><Link to={to}>{title}</Link></h3>{sub && <p>{sub}</p>}</div>
        <button type="button" className="info-save" aria-pressed={saved} aria-label={`${title} 즐겨찾기`} onClick={() => favorites.toggle(contentKey)}><Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} /></button>
      </div>
      <p className="info-summary">{summary}</p>
      <p className="info-meta">{flag && <b>{flag}</b>}{[...new Set(meta.filter(Boolean))].join(', ')}</p>
      {children}
    </article>
  );
}
