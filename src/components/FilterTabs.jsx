export default function FilterTabs({ items, active, onChange }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2">
      <div className="flex min-w-max gap-2">
        {items.map((item) => {
          const isActive = item === active;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'border-cyan/60 bg-cyan/15 text-cyan shadow-glow'
                  : 'border-white/10 bg-white/[0.04] text-muted hover:border-white/20 hover:text-slate-50'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
