import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ icon, title, description, to }) {
  return (
    <Link to={to} className="card group block p-5">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="text-3xl" aria-hidden="true">
          {icon}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-muted transition group-hover:border-cyan/40 group-hover:text-cyan">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
      <h3 className="text-lg font-black text-slate-50">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    </Link>
  );
}
