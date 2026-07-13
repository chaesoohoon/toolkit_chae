import { ArrowRight, Check, ChevronRight, Clock3, Route, ShieldCheck, Target } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Badge from './Badge.jsx';
import ContactCTA from './ContactCTA.jsx';
import PageMeta from './PageMeta.jsx';
import PromptCard from './PromptCard.jsx';
import RecipeCard from './RecipeCard.jsx';
import SectionTitle from './SectionTitle.jsx';
import TipCard from './TipCard.jsx';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { videoCourses, videoCourseNav } from '../data/videoCourses.js';
import { videoTips } from '../data/videoTips.js';

const byIds = (items, ids) => ids.map((id) => items.find((item) => item.id === id)).filter(Boolean);

export default function VideoCoursePage({ courseId }) {
  const course = videoCourses[courseId];
  const tips = byIds(videoTips, course.tipIds);
  const courseRecipes = byIds(recipes, course.recipeIds);
  const coursePrompts = byIds(prompts, course.promptIds);

  return (
    <div className="page-shell">
      <PageMeta title={course.title} description={course.description} />

      <nav className="-mx-4 mb-6 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0" aria-label="영상 제작 분야">
        <div className="flex min-w-max gap-2">
          {videoCourseNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${isActive ? 'border-cyan/60 bg-cyan/15 text-cyan' : 'border-white/10 bg-white/[0.04] text-muted hover:border-white/20 hover:text-white'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <header className="page-hero">
        <div className="max-w-4xl">
          <p className="eyebrow"><Route className="h-4 w-4" /> {course.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl">{course.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{course.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="lime"><Target className="h-3.5 w-3.5" /> 결과물</Badge>
            <span className="text-sm leading-7 text-slate-200">{course.outcome}</span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary" href="#course-workflow">제작 흐름 보기 <ArrowRight className="h-4 w-4" /></a>
            <Link className="btn-outline" to="/contact">교육 문의하기</Link>
          </div>
        </div>
      </header>

      <section id="course-workflow" className="section-gap scroll-mt-24" aria-labelledby={`${courseId}-workflow-title`}>
        <SectionTitle eyebrow="Workflow" title="처음부터 완성까지" description="도구를 열기 전에 현재 단계의 결과물을 확인하고 다음 단계로 넘어갑니다." />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {course.workflow.map((step, index) => (
            <li key={step} className="card flex min-h-24 items-center gap-4 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan/25 bg-cyan/10 text-sm font-black text-cyan">{index + 1}</span>
              <span className="text-sm font-bold leading-6 text-slate-100">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-gap" aria-labelledby={`${courseId}-concept-title`}>
        <SectionTitle eyebrow="Core Concepts" title="먼저 이해할 핵심 개념" />
        <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {course.concepts.map(([title, description], index) => (
            <article key={title} className="bg-panel p-5">
              <p className="text-xs font-bold text-cyan">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="mt-3 text-lg font-black text-white">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gap" aria-labelledby={`${courseId}-tips-title`}>
        <SectionTitle eyebrow="Step By Step" title="단계별 복습 카드" description={`${tips.length}개 핵심 카드에서 사용 순서, 문제와 해결 방법을 바로 확인할 수 있습니다.`} />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tips.map((tip) => <TipCard key={tip.id} tip={tip} />)}
        </div>
        <Link className="btn-outline mt-6" to={`/video?search=${encodeURIComponent(course.eyebrow.split(' ')[0])}`}>
          관련 영상 팁 전체 보기 <ChevronRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="section-gap" aria-labelledby={`${courseId}-recipe-title`}>
        <SectionTitle eyebrow="Practice" title="혼자 따라 하는 실전 레시피" description="기획부터 출력까지 하나의 결과물을 완성하고 체크리스트로 다시 확인합니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courseRecipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      </section>

      <section className="section-gap" aria-labelledby={`${courseId}-prompt-title`}>
        <SectionTitle eyebrow="Copy & Use" title="바로 복사하는 수업 프롬프트" description="필요한 정보를 입력한 뒤 복사하고, 결과가 일반적일 때는 수정 요청까지 이어서 사용합니다." />
        <div className="grid gap-4 xl:grid-cols-2">
          {coursePrompts.slice(0, 6).map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}
        </div>
        <Link className="btn-outline mt-6" to={`/prompts?search=${encodeURIComponent(course.eyebrow.split(' ')[0])}`}>
          관련 프롬프트 전체 보기 <ChevronRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="section-gap grid gap-6 lg:grid-cols-[1.2fr_0.8fr]" aria-label="최종 확인">
        <div>
          <SectionTitle eyebrow="Final Check" title="완성 전 체크리스트" />
          <ul className="space-y-3">
            {course.checks.map((item) => (
              <li key={item} className="flex gap-3 border-b border-white/10 pb-3 text-sm leading-7 text-slate-200">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-lime/10 text-lime"><Check className="h-4 w-4" /></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-lg border border-amber-300/20 bg-amber-300/[0.06] p-5" aria-label="저작권과 안전 안내">
          <p className="eyebrow text-amber-200"><ShieldCheck className="h-4 w-4" /> Rights & Safety</p>
          <h2 className="mt-4 text-xl font-black text-white">권리와 공개 범위 확인</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{course.caution}</p>
          <p className="mt-4 flex gap-2 text-xs leading-6 text-slate-400"><Clock3 className="mt-1 h-3.5 w-3.5 shrink-0" />AI 도구의 기능, 요금, 라이선스는 변경될 수 있으므로 작업 시점의 공식 안내를 확인하세요.</p>
        </aside>
      </section>

      <div className="section-gap">
        <ContactCTA title="OBS · AI 영상 · 숏폼 콘텐츠 제작 수업이 필요하신가요?" />
      </div>
    </div>
  );
}
