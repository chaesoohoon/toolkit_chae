import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import SourceCard from '../components/SourceCard.jsx';
import { designSources, sourceCategories } from '../data/sources.js';
import PageMeta from '../components/PageMeta.jsx';

export default function SourcesPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return designSources.filter((source) => {
      const matchesCategory = category === '전체' || source.category === category || source.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(source).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="디자인 소스" />
      <SectionTitle
        eyebrow="Design Sources"
        title="디자인 소스 다운받기"
        description="카드뉴스, 상세페이지, 포스터, 썸네일, 발표자료, 포트폴리오 제작에 바로 활용할 수 있는 디자인 소스 사이트를 모았습니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">다운로드 전 확인사항</Badge>
        <Badge variant="cyan">Photoshop · Illustrator · Premiere 연결</Badge>
        <Badge variant="violet">추천 사이트 묶음</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="무료 이미지, 아이콘, 한글 폰트, 목업, 효과음, 패턴 검색" />
        <FilterTabs items={sourceCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </div>
  );
}
