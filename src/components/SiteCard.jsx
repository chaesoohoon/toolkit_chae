import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge, { PricingBadge } from './Badge.jsx';
import Rating from './Rating.jsx';
import StatusActions from './StatusActions.jsx';

export default function SiteCard({ site }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-50">{site.name}</h3>
          <p className="mt-1 break-all text-xs text-cyan">{site.url}</p>
        </div>
        {site.featured && <Badge variant="lime">추천</Badge>}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {site.categories.slice(0, 3).map((category) => (
          <Badge key={category} variant="cyan">{category}</Badge>
        ))}
        <PricingBadge pricing={site.pricing} />
      </div>
      <p className="text-sm leading-6 text-slate-300">{site.summary}</p>
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">추천 사용 상황</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {site.bestFor.slice(0, 4).map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        <span className="font-bold text-lime">수업 활용</span> {site.classUse}
      </p>
      <p className="mt-3 text-sm leading-6 text-muted">
        <span className="font-bold text-danger">주의</span> {site.caution}
      </p>
      <div className="mt-4">
        <Rating value={site.popular || site.featured ? 5 : 4} />
      </div>
      <StatusActions contentKey={'사이트:' + site.id} compact allowComplete={false} />
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <a className="btn-primary" href={site.url} target="_blank" rel="noreferrer" aria-label={site.name + ' 새 창 열기'}>
          사이트 열기 <ExternalLink className="h-4 w-4" />
        </a>
        <Link className="btn-outline" to={`/sites/${site.id}`}>
          활용법 보기 <ArrowRight className="h-4 w-4" />
        </Link>
        <Link className="btn-outline" to="/prompts">
          관련 프롬프트
        </Link>
      </div>
    </article>
  );
}
