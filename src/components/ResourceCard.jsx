import { Download } from 'lucide-react';
import Badge from './Badge.jsx';
import CopyButton from './CopyButton.jsx';
import StatusActions from './StatusActions.jsx';
import { Link } from 'react-router-dom';

export default function ResourceCard({ resource }) {
  const downloadTemplate = () => {
    const blob = new Blob([resource.template], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${resource.id}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <article className="card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xl">
            {resource.icon}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-50">{resource.title}</h3>
            <p className="text-sm text-muted">{resource.type}</p>
          </div>
        </div>
        {resource.featured && <Badge variant="lime">추천</Badge>}
      </div>
      <p className="text-sm leading-6 text-slate-300">{resource.useCase}</p>
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">추천 대상</p>
        <p className="mt-2 text-sm leading-6 text-muted">{resource.audience}</p>
        <p className="mt-3 text-xs font-bold uppercase text-cyan">미리보기</p>
        <p className="mt-2 text-sm leading-6 text-muted">{resource.preview}</p>
      </div>
      <pre className="mt-4 max-h-48 overflow-auto rounded-lg border border-cyan/15 bg-base/80 p-4 text-xs leading-6 text-slate-200">
        <code>{resource.template}</code>
      </pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="cyan">{resource.category}</Badge>
        {resource.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <StatusActions contentKey={'자료실:' + resource.id} compact allowComplete={false} />
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <CopyButton text={resource.template} className="btn-primary" />
        <button className="btn-outline" type="button" onClick={downloadTemplate}>
          <Download className="h-4 w-4" />
          다운로드
        </button>
        <Link className="btn-outline" to="/sites">
          관련 사이트
        </Link>
      </div>
    </article>
  );
}
