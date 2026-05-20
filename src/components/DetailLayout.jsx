import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';

export default function DetailLayout({ backTo, eyebrow, title, description, meta = [], children }) {
  return (
    <div className="page-shell">
      <Link to={backTo} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-cyan">
        <ArrowLeft className="h-4 w-4" />
        목록으로 돌아가기
      </Link>
      <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-violet md:p-8">
        <Badge variant="cyan">{eyebrow}</Badge>
        <h1 className="mt-4 text-3xl font-black leading-tight text-slate-50 md:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{description}</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          {meta.map((item) => (
            <Badge key={item} variant="violet">
              {item}
            </Badge>
          ))}
        </div>
      </section>
      <div className="mt-8 grid gap-6">{children}</div>
    </div>
  );
}

export function DetailSection({ title, children }) {
  return (
    <section className="rounded-lg border border-white/10 bg-card/80 p-5 md:p-6">
      <h2 className="text-xl font-black text-slate-50">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-slate-300">{children}</div>
    </section>
  );
}

export function DetailList({ items, ordered = false }) {
  const Component = ordered ? 'ol' : 'ul';
  return (
    <Component className="space-y-2">
      {items?.map((item, index) => (
        <li key={`${item}-${index}`} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
          <span>{ordered ? `${index + 1}. ${item}` : item}</span>
        </li>
      ))}
    </Component>
  );
}
