import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import TipCard from '../components/TipCard.jsx';
import { aiTipCategories, aiTips } from '../data/aiTips.js';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';

export default function AiPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return aiTips.filter((tip) => {
      const matchesCategory = category === '전체' || tip.category === category || tip.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(tip).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="AI 활용" />
      <SectionTitle
        eyebrow="AI Tools"
        title="AI 활용 꿀팁"
        description="ChatGPT부터 Flow, Gemini, NotebookLM, Gamma, Canva까지 수업에서 활용한 AI 작업법을 상황별로 정리했습니다. 툴 이름보다 중요한 건 언제 어떤 순서로 써야 하는지입니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">최근 검토 2026.07</Badge>
        <Badge variant="cyan">추천 자료 표시</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Flow, 캐릭터, 카드뉴스, 상세페이지, 포트폴리오, 면접 검색" />
        <FilterTabs items={aiTipCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tip) => (
          <TipCard key={tip.id} tip={tip} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="AI 활용 교육과 콘텐츠 제작 과정이 필요하신가요?" /></div>
    </div>
  );
}
