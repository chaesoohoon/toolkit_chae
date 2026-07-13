import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import SiteCard from '../components/SiteCard.jsx';
import { siteCategories, sites } from '../data/sites.js';
import PageMeta from '../components/PageMeta.jsx';

export default function SitesPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return sites.filter((site) => {
      const matchesCategory = category === '전체' || site.categories.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(site).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="유용한 사이트" />
      <SectionTitle
        eyebrow="Useful Sites"
        title="유용한 사이트 모음"
        description="디자인, AI, 영상, 폰트, 이미지, 목업, 아이콘, 포트폴리오 제작에 바로 써먹을 수 있는 사이트를 목적별로 정리했습니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">사이트 열기</Badge>
        <Badge variant="cyan">상업적 사용 주의사항</Badge>
        <Badge variant="violet">수업 활용 예시 포함</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="폰트, 목업, 무료 이미지, 효과음, Flow, 포트폴리오 검색" />
        <FilterTabs items={siteCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {filtered.map((site) => (
          <SiteCard key={site.id} site={site} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </div>
  );
}
