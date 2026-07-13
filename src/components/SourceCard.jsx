import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';
import StatusActions from './StatusActions.jsx';

export default function SourceCard({ source }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <Badge variant="cyan">{source.category}</Badge>
          <h3 className="mt-3 text-xl font-black text-slate-50">{source.title}</h3>
        </div>
        <Badge variant="violet">{source.sourceType}</Badge>
      </div>
      <div className="rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">추천 사이트</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {source.recommendedSites.map((site) => (
            <Badge key={site} variant="lime">{site}</Badge>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">
        <span className="font-bold text-lime">언제 사용</span> {source.workUse}
      </p>
      <p className="mt-3 text-sm leading-6 text-muted">
        <span className="font-bold text-danger">다운로드 전 확인</span> {source.checkBefore}
      </p>
      <p className="mt-3 text-sm leading-6 text-muted">
        <span className="font-bold text-cyan">작업 연결</span> {source.workflow}
      </p>
      <div className="mt-4 rounded-lg border border-lime/20 bg-lime/10 p-4 text-sm leading-6 text-slate-200">
        <span className="font-bold text-lime">채수훈식 꿀팁</span> {source.teacherTip}
      </div>
      <StatusActions contentKey={'디자인 소스:' + source.id} compact allowComplete={false} />
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <Link className="btn-primary" to={`/sites?category=${encodeURIComponent(source.category)}`}>
          관련 사이트 <ExternalLink className="h-4 w-4" />
        </Link>
        <Link className="btn-outline" to="/resources">
          관련 자료실
        </Link>
      </div>
    </article>
  );
}
