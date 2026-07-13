import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { portfolioCategories, portfolioKits } from '../data/portfolioKits.js';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';

export default function PortfolioPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return portfolioKits.filter((item) => {
      const matchesCategory = category === '전체' || item.category === category;
      const matchesQuery = !lowerQuery || JSON.stringify(item).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="포트폴리오" />
      <SectionTitle
        eyebrow="Portfolio Kit"
        title="포트폴리오 / 취업 키트"
        description="결과물만 보여주는 포트폴리오보다 작업 의도와 과정을 보여주는 포트폴리오가 더 강합니다. 수료 후 작품 정리, 자기소개, 면접 준비에 필요한 자료를 모았습니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">수료 후 7일 체크리스트</Badge>
        <Badge variant="cyan">취업 지원 전 점검표</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="포트폴리오, 면접, AI 사용 내역, 자기소개 검색" />
        <FilterTabs items={portfolioCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="포트폴리오와 취업 준비 교육이 필요하신가요?" /></div>
    </div>
  );
}
