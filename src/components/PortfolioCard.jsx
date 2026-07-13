import Badge from './Badge.jsx';
import StatusActions from './StatusActions.jsx';

export default function PortfolioCard({ item }) {
  return (
    <article className="card h-full p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xl">
          {item.icon}
        </span>
        <div>
          <h3 className="text-lg font-black text-slate-50">{item.title}</h3>
          <p className="text-sm text-muted">{item.category}</p>
        </div>
      </div>
      <p className="text-sm leading-6 text-slate-300">{item.description}</p>
      <ul className="mt-4 space-y-2">
        {item.checklist.map((check) => (
          <li key={check} className="flex gap-2 text-sm leading-6 text-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
            {check}
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-lg border border-lime/20 bg-lime/10 p-4 text-sm leading-6 text-slate-200">
        <span className="font-bold text-lime">추천 팁</span> {item.tip}
      </div>
      <Badge variant="violet" className="mt-4">
        취업 준비 키트
      </Badge>
      <StatusActions contentKey={'포트폴리오:' + item.id} compact allowComplete={false} />
    </article>
  );
}
