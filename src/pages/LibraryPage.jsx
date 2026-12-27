import { ArrowRight, CheckCircle2, Clapperboard, Code2, PenTool, Sparkles, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { aiTips } from '../data/aiTips.js';
import { graphicTips } from '../data/graphicTips.js';
import { recipes } from '../data/recipes.js';
import { learningFields, libraryNav, videoNav, popularToolIds, recommendedPaths } from '../data/siteConfig.js';
import { tools } from '../data/tools.js';
import { updates } from '../data/updates.js';
import { videoTips } from '../data/videoTips.js';

const fieldIcons = { ai: Sparkles, graphic: PenTool, video: Clapperboard, vibe: Code2 };
const recipeIds = ['ai-30sec-shorts', 'vrew-lecture-edit', 'flow-premiere-shortform', 'notebooklm-study-pack', 'ai-studio-vercel-deploy', 'youtube-first-upload'];
const videoLearningPaths = [
  { title: '영상 제작 추천 학습 경로', to: '/obs', steps: ['OBS 화면 녹화', 'Vrew 자동 자막', 'Premiere 편집', 'YouTube 업로드'], description: '프로그램 강의와 시연 영상을 화면·소리 테스트부터 업로드까지 완성합니다.' },
  { title: 'AI 숏폼 추천 학습 경로', to: '/shortform', steps: ['기획', '대본', 'Flow', 'Vrew', 'Premiere', '마케팅'], description: '촬영 여부와 관계없이 한 가지 메시지가 분명한 30초 영상을 만듭니다.' },
  { title: '시네마틱 영상 추천 학습 경로', to: '/cinematic', steps: ['로그라인', '스토리보드', 'AI 이미지·영상', 'Suno', 'Premiere', 'After Effects'], description: '이야기와 감정을 설계해 오리지널 가상 영화 티저까지 연결합니다.' },
];
const videoProjectIds = ['project-obs-lecture', 'project-ai-info-shortform', 'project-ai-character-shortform', 'project-original-movie-teaser', 'project-class-promo-reels'];
const popularVideoContent = [
  { title: 'OBS 화면 녹화', description: '전체 화면과 프로그램 창을 목적에 맞게 녹화합니다.', to: '/tips/obs-display-capture' },
  { title: 'Vrew 자동 자막', description: '말을 글자로 바꾸고 오타와 줄바꿈을 정리합니다.', to: '/tips/vrew-auto-caption' },
  { title: '숏폼 후킹 공식', description: '첫 1~3초에 다음 장면을 볼 이유를 만듭니다.', to: '/tips/marketing-hook-library' },
  { title: '시네마틱 구도', description: '카메라 거리로 감정과 중요한 단서를 전달합니다.', to: '/tips/cinematic-shot-medium-close' },
  { title: '가상 영화 티저', description: '오리지널 영화의 30·45초 티저 구조를 만듭니다.', to: '/tips/virtual-movie-teaser-structure' },
  { title: 'Suno 영화 음악', description: '티저의 시작, 고조, 정적과 마지막 타이틀을 설계합니다.', to: '/prompts?search=Suno%20영화%20티저%20음악' },
  { title: '숏폼 업로드 체크리스트', description: '화면, 오디오, 권리와 업로드 정보를 최종 확인합니다.', to: '/tips/marketing-upload-checklist' },
];

function getFieldCount(id) {
  if (id === 'ai') return aiTips.length + tools.filter((tool) => tool.category.startsWith('AI')).length;
  if (id === 'graphic') return graphicTips.length;
  if (id === 'video') return videoTips.length + tools.filter((tool) => ['영상 편집', 'AI 음성·더빙', 'AI 음악·오디오'].includes(tool.category)).length;
  return tools.filter((tool) => tool.category === '바이브코딩·웹 제작').length + 10;
}

export default function LibraryPage() {
  const popularTools = popularToolIds.map((id) => tools.find((tool) => tool.id === id)).filter(Boolean);
  const popularRecipes = recipeIds.map((id) => recipes.find((recipe) => recipe.id === id)).filter(Boolean);
  const videoProjects = videoProjectIds.map((id) => recipes.find((recipe) => recipe.id === id)).filter(Boolean);

  return (
    <div className="page-shell">
      <PageMeta title="전체 자료" description="AI, 그래픽디자인, 영상, 바이브코딩 자료를 분야별로 모은 페이지" />
      <PageHead title="전체 자료">그동안 모은 도구, 팁, 프롬프트, 작업 레시피가 분야별로 있어요. 찾는 말이 있으면 위쪽 검색이 더 빨라요.</PageHead>
      <nav className="library-nav" aria-label="자료 종류">{[libraryNav[0], libraryNav[1], libraryNav[2], { title: '영상 과정', items: videoNav }].map((group) => <div key={group.title}><h2>{group.title}</h2>{group.items.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>)}</nav>

      <section id="learning-fields" className="section-gap scroll-mt-24">
        <SectionTitle title="네 분야를 하나의 작업 흐름으로" description="기획에서 결과물, 편집, 배포까지 필요한 분야를 골라 복습할 수 있습니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {learningFields.map((field) => {
            const Icon = fieldIcons[field.id];
            return (
              <article key={field.id} className="card flex flex-col p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-ink/10 bg-ink/[0.04] text-accent"><Icon className="h-5 w-5" /></span>
                  <Badge variant="muted">{getFieldCount(field.id)}개 자료</Badge>
                </div>
                <h2 className="mt-5 text-xl font-bold text-ink">{field.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{field.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{field.programs.slice(0, 4).map((program) => <Badge key={program}>{program}</Badge>)}</div>
                <ul className="mt-5 space-y-2 text-sm text-soft">
                  {field.topics.slice(0, 3).map((topic) => <li key={topic} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{topic}</li>)}
                </ul>
                <Link className="btn-outline mt-6" to={field.to}>{field.title} 바로가기 <ArrowRight className="h-4 w-4" /></Link>
              </article>
            );
          })}
        </div>
      </section>

      <section id="core-content" className="section-gap scroll-mt-24">
        <SectionTitle title="무엇부터 볼지 막힐 때" description="처음 시작하는 수강생이 결과물까지 따라갈 수 있도록 학습 경로를 순서대로 정리했습니다." />
        <div className="grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-2">
          {recommendedPaths.map((path, index) => (
            <Link key={path.title} to={path.to} className="group bg-panel p-5 transition hover:bg-card md:p-6">
              <div className="flex items-start gap-4">
                <span className="text-xs font-bold text-accent">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-ink group-hover:text-accent">{path.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted">{path.description}</p>
                  <p className="mt-4 text-xs leading-6 text-faint">{path.steps.join(' → ')}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle title="영상 제작을 결과물까지 연결하는 세 가지 경로" description="화면 녹화, AI 숏폼, 시네마틱 영상 중 필요한 결과물에서 시작하세요." />
        <div className="grid gap-4 lg:grid-cols-3">
          {videoLearningPaths.map((path) => (
            <Link key={path.title} to={path.to} className="card group flex min-h-64 flex-col p-5">
              <Clapperboard className="h-5 w-5 text-violet" />
              <h2 className="mt-5 text-lg font-black text-ink group-hover:text-accent">{path.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{path.description}</p>
              <p className="mt-auto pt-5 text-xs leading-6 text-faint">{path.steps.join(' → ')}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-gap grid gap-10 xl:grid-cols-2">
        <div>
          <SectionTitle title="추천 수업 프로젝트" description="한 편의 완성 결과물을 기준으로 도구와 작업 순서를 익힙니다." />
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {videoProjects.map((recipe) => (
              <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="group flex items-center gap-4 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink/10 bg-ink/[0.04] text-xs font-black text-accent">{recipe.icon}</span>
                <span className="min-w-0 flex-1"><strong className="block text-sm text-ink group-hover:text-accent">{recipe.title}</strong><span className="mt-1 block truncate text-xs text-faint">{recipe.result}</span></span>
                <ArrowRight className="h-4 w-4 shrink-0 text-faint" />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle title="지금 많이 찾는 영상 콘텐츠" description="수업에서 자주 다시 확인하는 핵심 기능과 체크리스트입니다." />
          <div className="grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {popularVideoContent.map((item) => (
              <Link key={item.title} to={item.to} className="group min-h-32 bg-panel p-4 transition hover:bg-card">
                <strong className="text-sm text-ink group-hover:text-accent">{item.title}</strong>
                <p className="mt-2 text-xs leading-6 text-faint">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="section-gap"><ContactCTA compact /></div>

      <section className="section-gap">
        <SectionTitle title="수업에서 자주 쓰는 핵심 도구" description="도구의 이름보다 언제 쓰고 무엇을 확인해야 하는지를 중심으로 정리했습니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popularTools.map((tool) => (
            <Link key={tool.id} to={'/tools/' + tool.id} className="card group p-5">
              <div className="flex items-center justify-between gap-3"><span className="text-xl font-extrabold text-accent">{tool.icon}</span>{tool.isNew && <Badge variant="success">새 자료</Badge>}</div>
              <h2 className="mt-4 text-lg font-bold text-ink group-hover:text-accent">{tool.name}</h2>
              <p className="mt-2 text-xs font-semibold text-faint">{tool.category}</p>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">{tool.summary}</p>
              <p className="mt-4 text-xs text-faint">최근 검토 {tool.reviewedAt}</p>
            </Link>
          ))}
        </div>
        <Link className="btn-outline mt-6" to="/tools"><Wrench className="h-4 w-4" />도구 모음 전체 보기</Link>
      </section>

      <section className="section-gap">
        <SectionTitle title="인기 작업 레시피" description="여러 도구를 실제 결과물로 연결하는 전체 작업 순서입니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {popularRecipes.map((recipe) => (
            <article key={recipe.id} className="card flex flex-col p-5">
              <div className="flex items-center justify-between gap-3"><Badge variant="cyan">{recipe.category}</Badge><span className="text-xs text-faint">{recipe.estimatedTime}</span></div>
              <h2 className="mt-4 text-lg font-bold text-ink">{recipe.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{recipe.summary}</p>
              <p className="mt-4 line-clamp-2 text-xs leading-6 text-faint">{recipe.tools.join(' · ')}</p>
              <Link className="btn-outline mt-5" to={'/recipes/' + recipe.id}>레시피 보기 <ArrowRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle title="최근 업데이트" description="등록일과 별개로 수업 활용 흐름과 외부 기능을 다시 검토한 시점을 표시합니다." />
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {updates.slice(0, 6).map((update) => (
            <Link key={update.id} to={update.href} className="flex flex-col gap-2 py-5 transition hover:bg-ink/[0.02] sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 sm:w-44"><Badge variant={update.status === '신규' ? 'success' : 'cyan'}>{update.status || '업데이트'}</Badge><span className="text-xs text-faint">{update.type}</span></div>
              <strong className="flex-1 text-sm text-ink">{update.title}</strong>
              <span className="text-xs text-faint">최근 검토 {update.reviewedAt || update.date}</span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-faint">외부 AI 도구의 기능과 가격 정책은 변경될 수 있으므로 실제 작업 전 공식 사이트를 확인하세요.</p>
      </section>

      <div className="section-gap"><ContactCTA title="수업과 실무 프로젝트에 맞는 교육이 필요하신가요?" /></div>
    </div>
  );
}
