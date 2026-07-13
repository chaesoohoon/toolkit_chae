import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import ToolCard from '../components/ToolCard.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { toolCategories, tools } from '../data/tools.js';
import useStoredSet from '../hooks/useStoredSet.js';

export default function ToolsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');
  const [difficulty, setDifficulty] = useState('전체');
  const [freeOnly, setFreeOnly] = useState(false);
  const [popularOnly, setPopularOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favorites = useStoredSet('favorites');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = category === '전체' || tool.toolCategory === category || tool.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(tool).toLowerCase().includes(lowerQuery);
      const matchesDifficulty = difficulty === '전체' || tool.difficulty === difficulty;
      const matchesFree = !freeOnly || tool.pricing.includes('무료');
      const matchesPopular = !popularOnly || tool.popular || tool.recommended;
      const matchesNew = !newOnly || tool.isNew || tool.reviewedAt === '2026.07';
      const matchesFavorite = !favoritesOnly || favorites.has('도구:' + tool.id);
      return matchesCategory && matchesQuery && matchesDifficulty && matchesFree && matchesPopular && matchesNew && matchesFavorite;
    });
  }, [category, difficulty, favorites.items, favoritesOnly, freeOnly, newOnly, popularOnly, query]);

  return (
    <div className="page-shell">
      <PageMeta title="도구 모음" />
      <SectionTitle
        eyebrow="AI Tool Directory"
        title="AI 생성형 도구 모음"
        description="글쓰기, 이미지, 영상, 발표자료, 디자인, 자료정리, 코딩까지 수업에서 바로 활용할 수 있는 AI 도구를 목적별로 정리했습니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">실제 사이트 바로가기</Badge>
        <Badge variant="cyan">수업 활용도 별점</Badge>
        <Badge variant="violet">관련 프롬프트·레시피 연결</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="ChatGPT, Flow, Firefly, 자막, 배경 제거, 무료 추천 검색" />
        <FilterTabs items={toolCategories} active={category} onChange={setCategory} />
        <div className="flex flex-wrap items-end gap-3 rounded-lg border border-white/10 bg-white/[0.025] p-4">
          <label className="filter-select min-w-32">난이도
            <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              {['전체', '초급', '중급', '고급'].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="filter-check"><input type="checkbox" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} />무료 사용 가능</label>
          <label className="filter-check"><input type="checkbox" checked={popularOnly} onChange={(event) => setPopularOnly(event.target.checked)} />인기·추천</label>
          <label className="filter-check"><input type="checkbox" checked={newOnly} onChange={(event) => setNewOnly(event.target.checked)} />신규·최근 검토</label>
          <label className="filter-check"><input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} />즐겨찾기만</label>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="도구 활용 교육과 실무 적용이 필요하신가요?" /></div>
    </div>
  );
}
