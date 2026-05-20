import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import Hero from '../components/Hero.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { aiTips } from '../data/aiTips.js';
import { graphicTips } from '../data/graphicTips.js';
import { videoTips } from '../data/videoTips.js';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { portfolioKits } from '../data/portfolioKits.js';
import { resources } from '../data/resources.js';
import { designSources } from '../data/sources.js';
import { sites, topSiteIds } from '../data/sites.js';
import { tools } from '../data/tools.js';

const quickAccess = [
  { icon: '🤖', title: 'AI 활용 꿀팁', description: '작업이 막힐 때 쓰는 AI 질문법과 수업식 활용 흐름', to: '/ai' },
  { icon: '🧠', title: 'AI 생성형 도구 모음', description: '글쓰기, 이미지, 영상, 발표, 자료정리 AI 도구 아카이브', to: '/tools' },
  { icon: '🔗', title: '유용한 사이트 모음', description: 'AI, 디자인 소스, 폰트, 목업, 음원 사이트 바로가기', to: '/sites' },
  { icon: '📦', title: '디자인 소스 다운받기', description: '이미지, 아이콘, 폰트, 목업, 배경 소스 실무 연결법', to: '/sources' },
  { icon: '🎬', title: '영상 디자인 꿀팁', description: 'Flow + Premiere 중심 숏폼 영상 제작 복습', to: '/video' },
  { icon: '✍️', title: '프롬프트 자료실', description: '복붙해서 바로 쓰는 글, 이미지, 영상, 취업 프롬프트', to: '/prompts' },
];

const searchCategories = ['전체', 'AI 꿀팁', 'AI 도구', '사이트', '소스', '그래픽', '영상', '프롬프트', '레시피', '포트폴리오', '자료실'];

const sourceShortcuts = [
  ['무료 이미지 찾기', '이미지', '/sources?category=이미지'],
  ['무료 영상 찾기', '영상', '/sources?category=영상'],
  ['아이콘 찾기', '아이콘', '/sources?category=아이콘'],
  ['한글 폰트 찾기', '폰트', '/sources?search=한글%20폰트'],
  ['목업 찾기', '목업', '/sources?category=목업'],
  ['색상 조합 찾기', '색상', '/sites?category=색상%20조합'],
  ['일러스트 찾기', '일러스트', '/sources?category=일러스트'],
  ['효과음 찾기', '효과음', '/sites?category=무료%20음원%20%2F%20효과음'],
];

const workflow = [
  ['ChatGPT', '30초 대본, 후킹, 컷 분할'],
  ['Flow', '캐릭터, 배경, 장면별 이미지 제작'],
  ['Remove.bg', '캐릭터 PNG 배경 제거'],
  ['Premiere Pro', '1080×1920, 중첩, 위치/크기 키프레임'],
  ['CapCut', '자동 자막, 효과, 모바일 마무리'],
];

function MiniCard({ item, group, href, description }) {
  return (
    <Link to={href} className="card group block p-4">
      <Badge variant={group === '영상' || group === '레시피' ? 'lime' : 'cyan'}>{group}</Badge>
      <h3 className="mt-3 line-clamp-2 font-black text-slate-50">{item.name || item.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{description || item.summary || item.description || item.useCase}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-cyan">
        열어보기 <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');

  const topSites = topSiteIds.map((id) => sites.find((site) => site.id === id)).filter(Boolean);
  const popularTools = tools.filter((tool) => tool.popular || tool.featured).slice(0, 8);
  const topPrompts = prompts.slice(0, 10);
  const topRecipes = recipes.filter((recipe) => recipe.popular || recipe.featured).slice(0, 8);

  const searchableItems = useMemo(
    () => [
      ...aiTips.map((item) => ({ ...item, group: 'AI 꿀팁', label: item.title, href: `/tips/${item.id}` })),
      ...tools.map((item) => ({ ...item, group: 'AI 도구', label: item.name, href: `/tools/${item.id}` })),
      ...sites.map((item) => ({ ...item, group: '사이트', label: item.name, href: `/sites/${item.id}` })),
      ...designSources.map((item) => ({ ...item, group: '소스', label: item.title, href: `/sources?search=${encodeURIComponent(item.title)}` })),
      ...graphicTips.map((item) => ({ ...item, group: '그래픽', label: item.title, href: `/tips/${item.id}` })),
      ...videoTips.map((item) => ({ ...item, group: '영상', label: item.title, href: `/tips/${item.id}` })),
      ...prompts.map((item) => ({ ...item, group: '프롬프트', label: item.title, href: `/prompts?search=${encodeURIComponent(item.title)}` })),
      ...recipes.map((item) => ({ ...item, group: '레시피', label: item.title, href: `/recipes/${item.id}` })),
      ...portfolioKits.map((item) => ({ ...item, group: '포트폴리오', label: item.title, href: '/portfolio' })),
      ...resources.map((item) => ({ ...item, group: '자료실', label: item.title, href: `/resources?search=${encodeURIComponent(item.title)}` })),
    ],
    [],
  );

  const searchResults = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    if (!lowerQuery && category === '전체') return [];
    return searchableItems
      .filter((item) => {
        const matchesCategory = category === '전체' || item.group === category;
        const matchesQuery = !lowerQuery || JSON.stringify(item).toLowerCase().includes(lowerQuery);
        return matchesCategory && matchesQuery;
      })
      .slice(0, 12);
  }, [category, query, searchableItems]);

  return (
    <div className="page-shell">
      <Hero />

      <section className="section-gap">
        <SectionTitle eyebrow="Start Here" title="바로 들어가는 핵심 메뉴" description="도구 이름을 외우는 곳이 아니라, 작업 중 막힌 지점으로 바로 들어가는 입구입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {quickAccess.map((item) => <CategoryCard key={item.title} {...item} />)}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Quick Search" title="빠른 검색" description="포토샵, Flow, 걷기, 목업, 폰트, 효과음, 면접처럼 지금 막힌 키워드로 전체 아카이브를 검색하세요." />
        <div className="card p-5">
          <div className="space-y-4">
            <SearchBar value={query} onChange={setQuery} placeholder="포토샵, 일러스트, 프리미어, Flow, 캐릭터, 걷기, 누끼, 목업, 폰트, 효과음, 면접 검색" />
            <FilterTabs items={searchCategories} active={category} onChange={setCategory} />
          </div>
          {(query || category !== '전체') && (
            <div className="mt-5">
              {searchResults.length > 0 ? (
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {searchResults.map((item) => (
                    <MiniCard key={`${item.group}-${item.id}`} item={{ title: item.label }} group={item.group} href={item.href} description={item.summary || item.description || item.useCase || item.classUse} />
                  ))}
                </div>
              ) : <EmptyState />}
            </div>
          )}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Today Tips" title="오늘 바로 쓰는 꿀팁" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {aiTips.filter((tip) => tip.featured || tip.popular).slice(0, 8).map((tip) => (
            <MiniCard key={tip.id} item={tip} group="AI 꿀팁" href={`/tips/${tip.id}`} description={tip.whenToUse} />
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="AI Tools" title="인기 AI 도구" description="수업에서 실제 작업 흐름에 자주 연결되는 생성형 도구입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {popularTools.map((tool) => (
            <MiniCard key={tool.id} item={tool} group={tool.toolCategory} href={`/tools/${tool.id}`} description={tool.useCase} />
          ))}
        </div>
        <Link className="btn-outline mt-5" to="/tools">AI 도구 모음 전체 보기 <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Top 12" title="유용한 사이트 TOP 12" description="수업생이 작업할 때 가장 자주 다시 열게 되는 사이트입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {topSites.map((site) => (
            <article key={site.id} className="card p-4">
              <Badge variant="lime">{site.categories[0]}</Badge>
              <h3 className="mt-3 font-black text-slate-50">{site.name}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{site.summary}</p>
              <div className="mt-4 grid gap-2">
                <a className="btn-primary" href={site.url} target="_blank" rel="noreferrer">사이트 바로가기 <ExternalLink className="h-4 w-4" /></a>
                <Link className="btn-outline" to={`/sites/${site.id}`}>수업 활용법 보기</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Source Links" title="디자인 소스 바로가기" description="이미지, 아이콘, 폰트, 목업, 배경 소스를 찾을 때 바로 들어가는 사이트 모음입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {sourceShortcuts.map(([title, badge, to]) => (
            <Link key={title} to={to} className="card p-5">
              <Badge variant="cyan">{badge}</Badge>
              <h3 className="mt-4 text-lg font-black text-slate-50">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">추천 사이트, 다운로드 전 확인사항, 프로그램 연결 활용법까지 같이 확인합니다.</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Flow + Premiere" title="Flow + Premiere 영상 제작 흐름" description="Runway/Pika 중심이 아니라, Flow로 소스를 만들고 Premiere에서 움직임을 완성하는 수업 흐름입니다." />
        <div className="card p-5">
          <div className="grid gap-3 md:grid-cols-5">
            {workflow.map(([name, description], index) => (
              <div key={name} className="rounded-lg border border-white/10 bg-base/55 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <Badge variant={index === 1 || index === 3 ? 'lime' : 'cyan'}>{String(index + 1).padStart(2, '0')}</Badge>
                  {index < workflow.length - 1 && <Route className="h-4 w-4 text-muted" />}
                </div>
                <h3 className="font-black text-slate-50">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Graphic Review" title="그래픽 디자인 핵심 복습" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {graphicTips.filter((tip) => tip.featured || tip.popular).slice(0, 8).map((tip) => (
            <MiniCard key={tip.id} item={tip} group={tip.program} href={`/tips/${tip.id}`} description={tip.hotTip} />
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Prompt Top 10" title="복붙 프롬프트 TOP 10" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {topPrompts.map((prompt) => (
            <MiniCard key={prompt.id} item={prompt} group={prompt.category} href={`/prompts?search=${encodeURIComponent(prompt.title)}`} description={prompt.whenToUse} />
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Recipes" title="작업 레시피 TOP 8" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {topRecipes.map((recipe) => (
            <MiniCard key={recipe.id} item={recipe} group={recipe.category} href={`/recipes/${recipe.id}`} description={recipe.summary} />
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Portfolio Kit" title="수료 후 포트폴리오 키트" description="작품을 모으는 단계에서 취업 지원 전 점검까지 이어지는 실전 체크리스트입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {portfolioKits.slice(0, 8).map((item) => (
            <MiniCard key={item.id} item={item} group="포트폴리오" href="/portfolio" description={item.tip} />
          ))}
        </div>
      </section>
    </div>
  );
}
