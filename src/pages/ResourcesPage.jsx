import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import ResourceCard from '../components/ResourceCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { resourceCategories, resources } from '../data/resources.js';
import PageMeta from '../components/PageMeta.jsx';

export default function ResourcesPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesCategory = category === '전체' || resource.category === category || resource.type === category;
      const matchesQuery = !lowerQuery || JSON.stringify(resource).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="자료실" />
      <SectionTitle
        eyebrow="Resources"
        title="자료실"
        description="수업 복습과 실무 작업에 바로 쓸 수 있는 체크리스트, 템플릿, 요약 자료 모음입니다. 파일이 없어도 카드 안의 템플릿을 바로 복사하거나 TXT로 받을 수 있습니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">템플릿 복사 지원</Badge>
        <Badge variant="cyan">최근 업데이트 2026.05</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="프리미어 체크리스트, Flow 프롬프트, 포트폴리오 양식 검색" />
        <FilterTabs items={resourceCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </div>
  );
}
