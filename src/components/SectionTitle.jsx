import Badge from './Badge.jsx';

export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <Badge variant="cyan">{eyebrow}</Badge>}
        <h2 className="mt-3 text-2xl font-black tracking-normal text-slate-50 md:text-3xl">
          {title}
        </h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{description}</p>}
      </div>
    </div>
  );
}
