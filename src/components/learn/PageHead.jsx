export default function PageHead({ title, children, aside }) {
  return (
    <header className="page-head">
      <div className="min-w-0"><h1>{title}</h1>{children && <p>{children}</p>}</div>
      {aside && <div className="page-head-aside">{aside}</div>}
    </header>
  );
}
