import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Clapperboard } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import SearchBar from '../components/SearchBar.jsx';
import VideoTipCard from '../components/VideoTipCard.jsx';
import { videoCategories, videoTips } from '../data/videoTips.js';
import { videoCourses } from '../data/videoCourses.js';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';

export default function VideoPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('전체');
  const [visibleCount, setVisibleCount] = useState(24);

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return videoTips.filter((tip) => {
      const matchesCategory = category === '전체' || tip.category === category || tip.program === category || tip.tags.includes(category);
      const matchesQuery = !lowerQuery || JSON.stringify(tip).toLowerCase().includes(lowerQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  useEffect(() => setVisibleCount(24), [query, category]);

  const courseCards = ['obs', 'shortform', 'cinematic', 'marketing', 'youtube'].map((id) => videoCourses[id]);
  const visibleTips = filtered.slice(0, visibleCount);

  return (
    <div className="page-shell">
      <PageMeta title="영상 제작" />
      <header className="page-heading">
        <p className="eyebrow"><Clapperboard className="h-4 w-4" /> Video Design</p>
        <h1>영상 제작 학습 허브</h1>
        <p>OBS 화면 녹화부터 AI 숏폼, 시네마틱 영상, 가상 영화 티저, 마케팅과 유튜브 운영까지 기획·제작·업로드·분석의 전체 흐름을 연결합니다.</p>
      </header>
      <div className="mb-6 rounded-lg border border-lime/20 bg-lime/10 p-4 text-sm leading-7 text-slate-200">
        <span className="font-black text-lime">핵심 흐름</span> ChatGPT → Flow → Vrew·클로바더빙 → Premiere Pro → Vrew·CapCut → YouTube Studio.
        자동 생성 결과보다 자막, 컷, 오디오와 모바일 최종 확인을 중요하게 다룹니다.
      </div>
      <section className="mb-10" aria-labelledby="video-course-title">
        <h2 id="video-course-title" className="mb-4 text-xl font-black text-white">분야별 학습 시작</h2>
        <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-5">
          {courseCards.map((course, index) => (
            <Link key={course.path} to={course.path} className="group flex min-h-52 flex-col bg-panel p-5 transition hover:bg-card">
              <span className="text-xs font-bold text-cyan">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-lg font-black leading-7 text-white">{course.eyebrow}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{course.description}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-cyan">시작하기 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>
      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="OBS, 화면 녹화, 숏폼, 시네마틱, 영화 티저, Vrew 검색" />
        <FilterTabs items={videoCategories} active={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleTips.map((tip) => (
          <VideoTipCard key={tip.id} tip={tip} />
        ))}
      </div>
      {visibleCount < filtered.length && (
        <button type="button" className="btn-outline mx-auto mt-6" onClick={() => setVisibleCount((count) => count + 24)}>
          영상 팁 더 보기 <ChevronDown className="h-4 w-4" />
        </button>
      )}
      {filtered.length === 0 && <div className="mt-8"><EmptyState /></div>}
      <div className="section-gap"><ContactCTA compact title="영상 제작 교육과 실무 콘텐츠 제작이 필요하신가요?" /></div>
    </div>
  );
}
