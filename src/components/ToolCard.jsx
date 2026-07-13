import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge, { DifficultyBadge, PricingBadge } from './Badge.jsx';
import Rating from './Rating.jsx';
import StatusActions from './StatusActions.jsx';

export default function ToolCard({ tool }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-2xl">
            {tool.icon}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-50">{tool.name}</h3>
            <p className="text-sm text-muted">{tool.category}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {tool.recommended && <Badge variant="lime">추천</Badge>}
          {tool.isNew && <Badge variant="success">신규</Badge>}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <DifficultyBadge level={tool.difficulty} />
        <PricingBadge pricing={tool.pricing} />
        <Badge variant="violet">{tool.toolCategory || tool.program}</Badge>
      </div>

      <p className="text-sm leading-6 text-slate-300">{tool.summary}</p>
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">추천 활용법</p>
        <p className="mt-2 text-sm leading-6 text-muted">{tool.useCase}</p>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        <span className="font-bold text-lime">채수훈식 꿀팁</span> {tool.teacherTip || tool.hotTip}
      </p>
      <div className="mt-4">
        <Rating value={tool.rating} />
      </div>
      <p className="mt-4 text-xs text-slate-500">최근 검토 {tool.reviewedAt}</p>
      <StatusActions contentKey={'도구:' + tool.id} compact allowComplete={false} />
      <div className="mt-4 flex flex-wrap gap-2">
        {tool.tags.slice(0, 4).map((tag, index) => (
          <Badge key={`${tag}-${index}`}>{tag}</Badge>
        ))}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {tool.url && (
          <a href={tool.url} target="_blank" rel="noreferrer" className="btn-primary" aria-label={tool.name + ' 공식 사이트 새 창 열기'}>
            바로가기 <ExternalLink className="h-4 w-4" />
          </a>
        )}
        <Link to={`/tools/${tool.id}`} className="btn-outline">
          상세보기 <ArrowRight className="h-4 w-4" />
        </Link>
        <Link to={`/prompts?search=${encodeURIComponent(tool.relatedPromptQuery || tool.name)}`} className="btn-outline">
          관련 프롬프트
        </Link>
        <Link to={'/recipes/' + (tool.relatedRecipeId || 'ai-card-news')} className="btn-outline">
          관련 레시피
        </Link>
      </div>
    </article>
  );
}
