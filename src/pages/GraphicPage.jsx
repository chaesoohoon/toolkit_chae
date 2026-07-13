import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import TipCard from '../components/TipCard.jsx';
import { graphicCategories, graphicTips } from '../data/graphicTips.js';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';

export default function GraphicPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return graphicTips.filter((tip) => {
      const matchesCategory = category === '전체' || tip.category === category || tip.program === category || tip.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(tip).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="그래픽디자인" />
      <SectionTitle
        eyebrow="Graphic Design"
        title="그래픽 디자인"
        description="포토샵, 일러스트, 인디자인에서 자주 쓰는 기능을 작업 상황별로 다시 정리했습니다. 기능 이름보다 중요한 건 어디에 써먹는지 아는 것입니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">Photoshop · Illustrator · InDesign</Badge>
        <Badge variant="cyan">최근 검토 2026.07</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="누끼, 마스크, 펜툴, GTQid, 포트폴리오 검색" />
        <FilterTabs items={graphicCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tip) => (
          <TipCard key={tip.id} tip={tip} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="그래픽디자인 교육과 결과물 제작이 필요하신가요?" /></div>
    </div>
  );
}
