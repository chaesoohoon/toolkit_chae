import { Bookmark, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import PageMeta from '../components/PageMeta.jsx';
import StatusActions from '../components/StatusActions.jsx';
import { contentIndex } from '../data/contentIndex.js';
import useStoredSet from '../hooks/useStoredSet.js';

export default function FavoritesPage() {
  const [mode, setMode] = useState('favorites');
  const favorites = useStoredSet('favorites');
  const completed = useStoredSet('completed');
  const current = mode === 'favorites' ? favorites.items : completed.items;
  const items = contentIndex.filter((item) => current.has(item.id));

  return (
    <div className="page-shell">
      <PageMeta title="내 학습함" />
      <section className="page-heading">
        <p className="eyebrow"><Bookmark className="h-4 w-4" /> My Archive</p>
        <h1>내 학습함</h1>
        <p>로그인 없이 이 브라우저에 저장한 즐겨찾기와 학습 완료 콘텐츠를 모아봅니다.</p>
      </section>
      <div className="mt-7 inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-1" role="tablist" aria-label="학습함 보기">
        <button type="button" className={mode === 'favorites' ? 'segment-active' : 'segment'} onClick={() => setMode('favorites')} role="tab" aria-selected={mode === 'favorites'}><Bookmark className="h-4 w-4" />즐겨찾기 {favorites.items.size}</button>
        <button type="button" className={mode === 'completed' ? 'segment-active' : 'segment'} onClick={() => setMode('completed')} role="tab" aria-selected={mode === 'completed'}><CheckCircle2 className="h-4 w-4" />학습 완료 {completed.items.size}</button>
      </div>
      {items.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="card flex flex-col p-5">
              <div className="flex flex-wrap gap-2"><Badge variant="cyan">{item.type}</Badge><Badge>{item.category}</Badge></div>
              <h2 className="mt-4 text-lg font-bold text-white"><Link to={item.href} className="hover:text-blue-300">{item.title}</Link></h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-400">{item.summary}</p>
              <div className="mt-auto pt-5"><StatusActions contentKey={item.id} compact allowComplete={item.type !== '도구' && item.type !== '사이트'} /></div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-panel mt-8"><p className="font-bold text-white">아직 저장된 콘텐츠가 없습니다.</p><p className="mt-2 text-sm text-slate-400">상세 페이지에서 즐겨찾기 또는 완료 표시를 눌러보세요.</p><Link className="btn-outline mt-5" to="/tools">콘텐츠 둘러보기</Link></div>
      )}
    </div>
  );
}
