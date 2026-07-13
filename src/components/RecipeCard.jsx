import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge, { DifficultyBadge } from './Badge.jsx';
import StatusActions from './StatusActions.jsx';

export default function RecipeCard({ recipe }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-2xl">
            {recipe.icon}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-50">{recipe.title}</h3>
            <p className="text-sm text-muted">{recipe.result}</p>
          </div>
        </div>
        {recipe.featured && <Badge variant="lime">핵심</Badge>}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <DifficultyBadge level={recipe.difficulty} />
        <Badge>
          <Clock className="h-3 w-3" /> {recipe.estimatedTime}
        </Badge>
        <Badge variant="cyan">{recipe.category}</Badge>
      </div>
      <p className="text-sm leading-6 text-slate-300">{recipe.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {recipe.tools.map((tool, index) => (
          <Badge key={`${tool}-${index}`} variant="violet">
            {tool}
          </Badge>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">작업 순서 요약</p>
        <ol className="mt-2 space-y-1 text-sm leading-6 text-muted">
          {recipe.steps.slice(0, 4).map((step, index) => (
            <li key={step}>
              {index + 1}. {step}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 text-xs text-slate-500">최근 검토 {recipe.reviewedAt || recipe.updatedAt}</p>
      <StatusActions contentKey={'작업 레시피:' + recipe.id} compact />
      <Link to={`/recipes/${recipe.id}`} className="btn-outline mt-5">
        상세보기 <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
