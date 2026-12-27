import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';
import PageMeta from './PageMeta.jsx';
import StatusActions from './StatusActions.jsx';

export default function DetailLayout({ backTo, eyebrow, title, description, meta = [], contentKey, allowComplete = true, reviewedAt, children }) {
  return (
    <div className="page-shell">
      <PageMeta title={title} description={description} />
      <Link to={backTo} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent">
        <ArrowLeft className="h-4 w-4" />
        목록으로 돌아가기
      </Link>
      <section className="border-b border-ink/10 pb-8 md:pb-10">
        <Badge variant="cyan">{eyebrow}</Badge>
        <h1 className="mt-4 max-w-5xl text-3xl font-extrabold leading-tight text-ink md:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-3xl text-base leading-8 text-soft">{description}</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          {[...new Set(meta.filter(Boolean))].map((item, index) => (
            <Badge key={`${item}-${index}`} variant="violet">
              {item}
            </Badge>
          ))}
          {reviewedAt && <Badge variant="success">최근 검토 {reviewedAt}</Badge>}
        </div>
        {contentKey && <StatusActions contentKey={contentKey} allowComplete={allowComplete} />}
      </section>
      <div className="mt-8 grid gap-6">{children}</div>
    </div>
  );
}

export function DetailSection({ title, children }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-card/80 p-5 md:p-6">
      <h2 className="text-xl font-black text-ink">{title}</h2>
      <div className="mt-4 max-w-3xl text-base leading-8 text-soft">{children}</div>
    </section>
  );
}

export function DetailList({ items, ordered = false }) {
  if (!items?.length) return <p className="text-faint">추가 자료를 준비 중입니다.</p>;
  const Component = ordered ? 'ol' : 'ul';
  return (
    <Component className={ordered ? 'space-y-0' : 'space-y-2'}>
      {items?.map((item, index) => (
        <li key={`${item}-${index}`} className={ordered ? 'detail-step' : 'flex gap-3'}>
          <span className={ordered ? 'detail-step-number' : 'mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent'}>{ordered ? index + 1 : ''}</span>
          <span>{item}</span>
        </li>
      ))}
    </Component>
  );
}
