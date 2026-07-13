import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import PromptCard from '../components/PromptCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { promptCategories, prompts } from '../data/prompts.js';
import PageMeta from '../components/PageMeta.jsx';

export default function PromptsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return prompts.filter((prompt) => {
      const matchesCategory = category === '전체' || prompt.category === category || prompt.tags?.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(prompt).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <PageMeta title="프롬프트" />
      <SectionTitle
        eyebrow="Prompt Library"
        title="프롬프트 자료실"
        description="이미지, 블로그, 카드뉴스, 상세페이지, 포트폴리오까지 수업에서 바로 써먹을 수 있는 복붙 프롬프트 모음입니다. 잘 쓰는 사람은 질문을 잘하는 사람이 아니라, 결과물이 나오게 조건을 잘 정리하는 사람입니다."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="lime">복사 버튼 지원</Badge>
        <Badge variant="cyan">Vrew · NotebookLM · 바이브코딩 추가</Badge>
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Flow 캐릭터, 걷는 캐릭터, 자기소개서, 카드뉴스 검색" />
        <FilterTabs items={promptCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {filtered.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </div>
  );
}
