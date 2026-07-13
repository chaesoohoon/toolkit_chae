import { Command, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchContent } from '../data/contentIndex.js';

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchContent(query, 12), [query]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) setQuery('');
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button type="button" className="search-trigger" onClick={() => setOpen(true)} aria-label="전체 검색 열기">
        <Search className="h-4 w-4" />
        <span className="hidden xl:inline">전체 검색</span>
        <kbd className="hidden 2xl:inline-flex"><Command className="h-3 w-3" />K</kbd>
      </button>
      {open && (
        <div className="modal-layer" role="presentation" onMouseDown={() => setOpen(false)}>
          <section
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="global-search-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-5 w-5 text-blue-300" />
              <label id="global-search-title" className="sr-only" htmlFor="global-search-input">사이트 전체 검색</label>
              <input
                id="global-search-input"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Vrew, 레이어 마스크, 자막, Vercel…"
                className="min-w-0 flex-1 bg-transparent py-2 text-base text-white outline-none placeholder:text-slate-500"
              />
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="검색 닫기">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[min(68vh,620px)] overflow-y-auto p-3">
              {!query && (
                <p className="px-3 py-8 text-center text-sm leading-7 text-slate-400">
                  도구, 팁, 프롬프트, 레시피, 사이트, 자료실을 한 번에 검색합니다.
                </p>
              )}
              {query && results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-slate-400">일치하는 콘텐츠가 없습니다.</p>
              )}
              <ul className="space-y-1">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link className="search-result" to={item.href} onClick={() => setOpen(false)}>
                      <span className="search-result-type">{item.type}</span>
                      <span className="min-w-0 flex-1">
                        <strong className="block truncate text-sm text-white">{item.title}</strong>
                        <span className="mt-1 line-clamp-1 block text-xs text-slate-400">{item.summary}</span>
                        <span className="mt-1 block text-xs text-slate-500">{item.category} · {item.program}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="btn-outline mt-3 w-full" to={'/search?q=' + encodeURIComponent(query)} onClick={() => setOpen(false)}>
                상세 필터로 검색하기
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
