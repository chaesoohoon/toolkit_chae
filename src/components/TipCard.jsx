import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge, { DifficultyBadge } from './Badge.jsx';
import StatusActions from './StatusActions.jsx';

export default function TipCard({ tip }) {
  const typeLabel = tip.type === 'video' ? '영상 팁' : tip.type === 'ai' ? 'AI 팁' : '그래픽 팁';
  const blockerText = Array.isArray(tip.blockers) ? tip.blockers.join(' · ') : tip.blockers || tip.studentMistakes?.[0];
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xl font-black text-cyan">
            {tip.icon}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-50">{tip.title}</h3>
            <p className="text-sm text-muted">{tip.program}</p>
          </div>
        </div>
        {tip.featured && <Badge variant="lime">추천</Badge>}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <DifficultyBadge level={tip.difficulty} />
        <Badge variant="violet">{tip.category}</Badge>
        <Badge>
          <Clock className="h-3 w-3" /> {tip.estimatedTime}
        </Badge>
      </div>
      <p className="text-sm leading-6 text-slate-300">{tip.summary}</p>
      {tip.whenToUse && (
        <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
          <p className="text-xs font-bold uppercase text-cyan">언제 쓰는지</p>
          <p className="mt-2 text-sm leading-6 text-muted">{tip.whenToUse}</p>
        </div>
      )}
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">작업 순서</p>
        <ol className="mt-2 space-y-1 text-sm leading-6 text-muted">
          {tip.steps.slice(0, 3).map((step, index) => (
            <li key={step}>
              {index + 1}. {step}
            </li>
          ))}
        </ol>
      </div>
      {blockerText && (
        <p className="mt-4 text-sm leading-6 text-muted">
          <span className="font-bold text-danger">자주 막히는 부분</span> {blockerText}
        </p>
      )}
      <p className="mt-4 text-sm leading-6 text-muted">
        <span className="font-bold text-lime">꿀팁</span> {tip.hotTip}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tip.tags.slice(0, 4).map((tag, index) => (
          <Badge key={`${tag}-${index}`}>{tag}</Badge>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">최근 검토 {tip.reviewedAt || tip.updatedAt}</p>
      <StatusActions contentKey={typeLabel + ':' + tip.id} compact />
      <Link to={`/tips/${tip.id}`} className="btn-outline mt-5">
        상세보기 <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
