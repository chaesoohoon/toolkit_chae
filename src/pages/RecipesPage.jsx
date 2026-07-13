import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { recipeCategories, recipes } from '../data/recipes.js';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';

export default function RecipesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      const matchesCategory = category === '전체' || recipe.category === category;
      const matchesQuery = !lowerQuery || JSON.stringify(recipe).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="작업 레시피" />
      <SectionTitle
        eyebrow="Recipes"
        title="작업 레시피"
        description="툴을 하나씩 배우는 것보다 중요한 건 여러 도구를 연결해서 결과물을 완성하는 흐름입니다. 이 페이지는 결과물 기준으로 작업 과정을 정리합니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">Vrew · YouTube · 바이브코딩 레시피 포함</Badge>
        <Badge variant="cyan">최근 검토 2026.07</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="카드뉴스, 상세페이지, 숏폼, 포트폴리오 레시피 검색" />
        <FilterTabs items={recipeCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="결과물 중심 교육과 프로젝트 진행이 필요하신가요?" /></div>
    </div>
  );
}
