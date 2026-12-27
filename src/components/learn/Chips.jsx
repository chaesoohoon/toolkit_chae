export default function Chips({ items, active, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {items.map((item) => {
        const [value, text, count] = Array.isArray(item) ? item : [item, item];
        return <button key={value} type="button" aria-pressed={active === value} onClick={() => onChange(value)}>{text}{count !== undefined && <span>{count}</span>}</button>;
      })}
    </div>
  );
}
