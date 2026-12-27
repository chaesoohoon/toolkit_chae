import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import PageMeta from '../components/PageMeta.jsx';
import StatusActions from '../components/StatusActions.jsx';
import { contentIndex, rank } from '../data/contentIndex.js';
import useStoredSet from '../hooks/useStoredSet.js';

const types = ['전체', ...new Set(contentIndex.map((item) => item.type))];
const difficulties = ['전체', '초급', '중급', '고급'];
const programs = ['전체', 'OBS Studio', 'AI 숏폼', '시네마틱 영상', '숏폼 마케팅', 'YouTube Studio', 'Suno', 'Vrew', 'Premiere Pro', 'Flow', 'ChatGPT', 'Gemini', 'Gemini Notebook', 'After Effects', 'CapCut', '클로바더빙', 'Photoshop', 'Illustrator', 'InDesign', 'Google AI Studio', 'GitHub', 'Vercel', 'Codex'];
const topics = ['전체', 'OBS Studio', 'AI 숏폼', '시네마틱', '영화 티저', '숏폼 마케팅', 'YouTube', '프로젝트형', '무료 도구', '촬영 없이 제작'];

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [type, setType] = useState('전체');
  const [difficulty, setDifficulty] = useState('전체');
  const [program, setProgram] = useState('전체');
  const [topic, setTopic] = useState('전체');
  const [freeOnly, setFreeOnly] = useState(false);
  const [popularOnly, setPopularOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);
  const favorites = useStoredSet('favorites');

  const results = useMemo(() => {
    const tokens = query.normalize('NFKC').toLocaleLowerCase('ko-KR').trim().split(/\s+/).filter(Boolean);
    return contentIndex.filter((item) => {
      const matchesQuery = tokens.length === 0 || tokens.every((token) => item.searchText.includes(token));
      const matchesType = type === '전체' || item.type === type;
      const matchesDifficulty = difficulty === '전체' || item.difficulty === difficulty;
      const matchesProgram = program === '전체' || item.program.includes(program) || item.title.includes(program);
      const normalizedTopic = topic.normalize('NFKC').toLocaleLowerCase('ko-KR');
      const matchesTopic = topic === '전체'
        || (topic === '프로젝트형' && item.projectType === '프로젝트형')
        || (topic === '무료 도구' && item.pricing.includes('무료'))
        || (topic === '촬영 없이 제작' && item.shootingFree)
        || item.searchText.includes(normalizedTopic);
      const matchesFree = !freeOnly || item.pricing.includes('무료');
      const matchesPopular = !popularOnly || item.popular;
      const matchesNew = !newOnly || item.isNew;
      const matchesFavorite = !favoritesOnly || favorites.has(item.id);
      return matchesQuery && matchesType && matchesDifficulty && matchesProgram && matchesTopic && matchesFree && matchesPopular && matchesNew && matchesFavorite;
    }).map((item, order) => ({ item, order, score: tokens.length ? rank(item, tokens) : 0 })).sort((a, b) => b.score - a.score || a.order - b.order).map(({ item }) => item);
  }, [difficulty, favorites.items, favoritesOnly, freeOnly, newOnly, popularOnly, program, query, topic, type]);

  useEffect(() => setVisibleCount(30), [difficulty, favoritesOnly, freeOnly, newOnly, popularOnly, program, query, topic, type]);

  const visibleResults = results.slice(0, visibleCount);

  return (
    <div className="page-shell">
      <PageMeta title="통합 검색" />
      <section className="page-heading">
        <h1>통합 검색</h1>
        <p>도구, 팁, 프롬프트, 레시피, 사이트, 자료실과 포트폴리오를 조건별로 찾아보세요.</p>
      </section>

      <section className="mt-8 rounded-lg border border-ink/10 bg-panel p-4 md:p-5" aria-label="검색 필터">
        <label className="relative block" htmlFor="site-search">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" />
          <input id="site-search" className="min-h-12 w-full rounded-lg border border-ink/10 bg-canvas pl-12 pr-4 text-sm text-ink outline-none focus:border-accent/50" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="OBS, 화면 녹화, 쇼츠, 시네마틱, 영화 티저, 후킹 검색" />
        </label>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="filter-select">콘텐츠 종류<select value={type} onChange={(event) => setType(event.target.value)}>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="filter-select">난이도<select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>{difficulties.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="filter-select">프로그램<select value={program} onChange={(event) => setProgram(event.target.value)}>{programs.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="filter-select">영상 분야<select value={topic} onChange={(event) => setTopic(event.target.value)}>{topics.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-soft">
          <label className="filter-check"><input type="checkbox" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} />무료 사용 가능</label>
          <label className="filter-check"><input type="checkbox" checked={popularOnly} onChange={(event) => setPopularOnly(event.target.checked)} />인기·수업 활용도 높음</label>
          <label className="filter-check"><input type="checkbox" checked={newOnly} onChange={(event) => setNewOnly(event.target.checked)} />신규·최근 업데이트</label>
          <label className="filter-check"><input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} />즐겨찾기만</label>
        </div>
      </section>

      <div className="mt-8 flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-ink">{results.length}개 결과</p>
        <span className="inline-flex items-center gap-2 text-xs text-faint"><SlidersHorizontal className="h-4 w-4" />필터 적용</span>
      </div>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleResults.map((item) => (
            <article key={item.id} className="card flex flex-col p-5">
              <div className="flex flex-wrap gap-2"><Badge variant="cyan">{item.type}</Badge><Badge>{item.category}</Badge></div>
              <h2 className="mt-4 text-lg font-bold text-ink"><Link to={item.href} className="hover:text-accent">{item.title}</Link></h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">{item.summary}</p>
              <p className="mt-4 text-xs text-faint">{item.program}{item.updatedAt ? ' · 최근 검토 ' + item.updatedAt : ''}</p>
              <div className="mt-auto pt-4"><StatusActions contentKey={item.id} compact allowComplete={!['도구', '사이트', '자료실'].includes(item.type)} /></div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-panel mt-6"><p className="font-bold text-ink">조건에 맞는 콘텐츠가 없습니다.</p><p className="mt-2 text-sm text-muted">검색어를 줄이거나 필터를 해제해 보세요.</p></div>
      )}
      {visibleCount < results.length && (
        <button type="button" className="btn-outline mx-auto mt-6" onClick={() => setVisibleCount((count) => count + 30)}>
          검색 결과 더 보기 <ChevronDown className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
