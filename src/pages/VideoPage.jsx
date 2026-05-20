import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import VideoTipCard from '../components/VideoTipCard.jsx';
import { videoCategories, videoTips } from '../data/videoTips.js';

export default function VideoPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return videoTips.filter((tip) => {
      const matchesCategory = category === '전체' || tip.category === category || tip.program === category || tip.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(tip).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="page-shell">
      <SectionTitle
        eyebrow="Video Design"
        title="영상 디자인"
        description="Flow로 캐릭터와 배경 소스를 만들고, Premiere Pro와 After Effects로 움직임을 완성하는 수업 기반 영상 제작 복습 페이지입니다. 영상은 AI툴 하나로 끝나는 게 아니라, Flow로 소스를 만들고 Premiere에서 편집 흐름을 완성하는 작업입니다."
      />
      <div className="mb-6 rounded-lg border border-lime/20 bg-lime/10 p-4 text-sm leading-7 text-slate-200">
        <span className="font-black text-lime">핵심 흐름</span> ChatGPT → Flow → Remove.bg → Premiere Pro → CapCut.
        Runway와 Pika는 Flow가 안 될 때 참고하는 대체 AI 영상툴로만 작게 정리했습니다.
      </div>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Flow, Premiere, 걷는 캐릭터, 키프레임, CapCut 검색" />
        <FilterTabs items={videoCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tip) => (
          <VideoTipCard key={tip.id} tip={tip} />
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </div>
  );
}
