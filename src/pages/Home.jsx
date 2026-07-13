import { ArrowRight, CheckCircle2, Clapperboard, Code2, PenTool, Sparkles, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import Hero from '../components/Hero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { aiTips } from '../data/aiTips.js';
import { graphicTips } from '../data/graphicTips.js';
import { recipes } from '../data/recipes.js';
import { learningFields, popularToolIds, recommendedPaths } from '../data/siteConfig.js';
import { tools } from '../data/tools.js';
import { updates } from '../data/updates.js';
import { videoTips } from '../data/videoTips.js';

const fieldIcons = { ai: Sparkles, graphic: PenTool, video: Clapperboard, vibe: Code2 };
const recipeIds = ['ai-30sec-shorts', 'vrew-lecture-edit', 'flow-premiere-shortform', 'notebooklm-study-pack', 'ai-studio-vercel-deploy', 'youtube-first-upload'];

function getFieldCount(id) {
  if (id === 'ai') return aiTips.length + tools.filter((tool) => tool.category.startsWith('AI')).length;
  if (id === 'graphic') return graphicTips.length;
  if (id === 'video') return videoTips.length + tools.filter((tool) => ['영상 편집', 'AI 음성·더빙', 'AI 음악·오디오'].includes(tool.category)).length;
  return tools.filter((tool) => tool.category === '바이브코딩·웹 제작').length + 10;
}

export default function Home() {
  const popularTools = popularToolIds.map((id) => tools.find((tool) => tool.id === id)).filter(Boolean);
  const popularRecipes = recipeIds.map((id) => recipes.find((recipe) => recipe.id === id)).filter(Boolean);

  return (
    <div className="page-shell">
      <PageMeta />
      <Hero />

      <section id="learning-fields" className="section-gap scroll-mt-24">
        <SectionTitle eyebrow="Learning Fields" title="네 분야를 하나의 작업 흐름으로" description="기획에서 결과물, 편집, 배포까지 필요한 분야를 골라 복습할 수 있습니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {learningFields.map((field) => {
            const Icon = fieldIcons[field.id];
            return (
              <article key={field.id} className="card flex flex-col p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-blue-300"><Icon className="h-5 w-5" /></span>
                  <Badge variant="muted">{getFieldCount(field.id)}개 자료</Badge>
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">{field.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">{field.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{field.programs.slice(0, 4).map((program) => <Badge key={program}>{program}</Badge>)}</div>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {field.topics.slice(0, 3).map((topic) => <li key={topic} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />{topic}</li>)}
                </ul>
                <Link className="btn-outline mt-6" to={field.to}>{field.title} 바로가기 <ArrowRight className="h-4 w-4" /></Link>
              </article>
            );
          })}
        </div>
      </section>

      <section id="core-content" className="section-gap scroll-mt-24">
        <SectionTitle eyebrow="Recommended Paths" title="무엇부터 볼지 막힐 때" description="처음 시작하는 수강생이 결과물까지 따라갈 수 있도록 학습 경로를 순서대로 정리했습니다." />
        <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-2">
          {recommendedPaths.map((path, index) => (
            <Link key={path.title} to={path.to} className="group bg-panel p-5 transition hover:bg-card md:p-6">
              <div className="flex items-start gap-4">
                <span className="text-xs font-bold text-blue-300">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-white group-hover:text-blue-200">{path.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{path.description}</p>
                  <p className="mt-4 text-xs leading-6 text-slate-500">{path.steps.join(' → ')}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-blue-300" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="section-gap"><ContactCTA compact /></div>

      <section className="section-gap">
        <SectionTitle eyebrow="Popular Tools" title="수업에서 자주 쓰는 핵심 도구" description="도구의 이름보다 언제 쓰고 무엇을 확인해야 하는지를 중심으로 정리했습니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popularTools.map((tool) => (
            <Link key={tool.id} to={'/tools/' + tool.id} className="card group p-5">
              <div className="flex items-center justify-between gap-3"><span className="text-xl font-extrabold text-blue-200">{tool.icon}</span>{tool.isNew && <Badge variant="success">신규</Badge>}</div>
              <h2 className="mt-4 text-lg font-bold text-white group-hover:text-blue-200">{tool.name}</h2>
              <p className="mt-2 text-xs font-semibold text-slate-500">{tool.category}</p>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-400">{tool.summary}</p>
              <p className="mt-4 text-xs text-slate-500">최근 검토 {tool.reviewedAt}</p>
            </Link>
          ))}
        </div>
        <Link className="btn-outline mt-6" to="/tools"><Wrench className="h-4 w-4" />도구 모음 전체 보기</Link>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Work Recipes" title="인기 작업 레시피" description="여러 도구를 실제 결과물로 연결하는 전체 작업 순서입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {popularRecipes.map((recipe) => (
            <article key={recipe.id} className="card flex flex-col p-5">
              <div className="flex items-center justify-between gap-3"><Badge variant="cyan">{recipe.category}</Badge><span className="text-xs text-slate-500">{recipe.estimatedTime}</span></div>
              <h2 className="mt-4 text-lg font-bold text-white">{recipe.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{recipe.summary}</p>
              <p className="mt-4 line-clamp-2 text-xs leading-6 text-slate-500">{recipe.tools.join(' · ')}</p>
              <Link className="btn-outline mt-5" to={'/recipes/' + recipe.id}>레시피 보기 <ArrowRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Recently Reviewed" title="최근 업데이트" description="등록일과 별개로 수업 활용 흐름과 외부 기능을 다시 검토한 시점을 표시합니다." />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {updates.slice(0, 6).map((update) => (
            <Link key={update.id} to={update.href} className="flex flex-col gap-2 py-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 sm:w-44"><Badge variant={update.status === '신규' ? 'success' : 'cyan'}>{update.status || '업데이트'}</Badge><span className="text-xs text-slate-500">{update.type}</span></div>
              <strong className="flex-1 text-sm text-white">{update.title}</strong>
              <span className="text-xs text-slate-500">최근 검토 {update.reviewedAt || update.date}</span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">외부 AI 도구의 기능과 가격 정책은 변경될 수 있으므로 실제 작업 전 공식 사이트를 확인하세요.</p>
      </section>

      <div className="section-gap"><ContactCTA title="수업과 실무 프로젝트에 맞는 교육이 필요하신가요?" /></div>
    </div>
  );
}
