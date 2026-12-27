import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchContent } from '../data/contentIndex.js';

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const results = useMemo(() => searchContent(query, 12), [query]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    };
    const handleOpen = (event) => {
      setQuery(event.detail || '');
      setOpen(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('toolkit:open-search', handleOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('toolkit:open-search', handleOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const before = document.activeElement;
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      setQuery('');
      (before?.isConnected ? before : triggerRef.current)?.focus?.({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button ref={triggerRef} type="button" className="search-trigger" onClick={() => setOpen(true)} aria-label="전체 검색 열기">
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">검색</span>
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
            <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
              <Search className="h-5 w-5 text-accent" />
              <label id="global-search-title" className="sr-only" htmlFor="global-search-input">사이트 전체 검색</label>
              <input
                id="global-search-input"
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="예) 누끼, 자막, 사진이 사라졌어요"
                className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-faint"
              />
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="검색 닫기">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[min(68vh,620px)] overflow-y-auto p-3">
              {!query && (
                <p className="px-3 py-8 text-center text-sm leading-7 text-muted">
                  실습, 해결법, 용어, 도구, 프롬프트를 한 번에 찾아요.
                </p>
              )}
              {query && results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-muted">찾는 말이 없어요. 짧은 낱말로 다시 찾아보세요.</p>
              )}
              <ul className="space-y-1">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link className="search-result" to={item.href} onClick={() => setOpen(false)}>
                      <span className="search-result-type">{item.type}</span>
                      <span className="min-w-0 flex-1">
                        <strong className="block truncate text-sm text-ink">{item.title}</strong>
                        <span className="mt-1 line-clamp-1 block text-xs text-muted">{item.summary}</span>
                        <span className="mt-1 block text-xs text-faint">{item.category}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="btn-outline mt-3 w-full" to={'/search?q=' + encodeURIComponent(query)} onClick={() => setOpen(false)}>
                조건을 골라 찾기
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
