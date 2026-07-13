import Badge from './Badge.jsx';
import CopyButton from './CopyButton.jsx';
import StatusActions from './StatusActions.jsx';
import { Link } from 'react-router-dom';

export default function PromptCard({ prompt }) {
  return (
    <article className="card min-w-0 flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xl">
            {prompt.icon}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-50">{prompt.title}</h3>
            <p className="text-sm text-muted">{prompt.tool}</p>
          </div>
        </div>
        {prompt.featured && <Badge variant="lime">추천</Badge>}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Badge variant="cyan">{prompt.category}</Badge>
        <Badge variant="violet">{prompt.purpose}</Badge>
      </div>
      <p className="text-sm leading-6 text-slate-300">{prompt.description}</p>
      <div className="mt-4 rounded-lg border border-white/10 bg-base/55 p-4">
        <p className="text-xs font-bold uppercase text-cyan">언제 쓰는지</p>
        <p className="mt-2 text-sm leading-6 text-muted">{prompt.whenToUse}</p>
        <p className="mt-3 text-xs font-bold uppercase text-cyan">입력해야 할 정보</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {prompt.inputFields?.map((field) => (
            <Badge key={field}>{field}</Badge>
          ))}
        </div>
      </div>
      <pre className="mt-4 max-h-64 w-full max-w-full overflow-auto whitespace-pre-wrap break-words rounded-lg border border-cyan/15 bg-base/80 p-4 text-xs leading-6 text-slate-200 shadow-inner">
        <code>{prompt.prompt}</code>
      </pre>
      <div className="mt-4 rounded-lg border border-violet/20 bg-violet/10 p-4 text-sm leading-6 text-slate-200">
        <span className="font-bold text-violet">결과가 별로일 때</span> {prompt.repairPrompt}
      </div>
      {prompt.caution && (
        <p className="mt-4 text-xs leading-6 text-slate-500"><span className="font-bold text-slate-300">주의사항</span> {prompt.caution}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {prompt.tags?.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <StatusActions contentKey={'프롬프트:' + prompt.id} compact allowComplete={false} />
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <CopyButton text={prompt.prompt} />
        <CopyButton text={`${prompt.prompt}\n\n추가 요청:\n${prompt.repairPrompt}`} className="btn-outline" label="수정 요청 포함 복사" />
        <Link className="btn-outline" to={prompt.relatedRecipes?.[0] ? '/recipes/' + prompt.relatedRecipes[0] : '/recipes'}>
          관련 레시피
        </Link>
      </div>
    </article>
  );
}
