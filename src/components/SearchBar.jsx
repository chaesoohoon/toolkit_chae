import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = '검색어를 입력하세요' }) {
  return (
    <label className="relative block w-full">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/10 bg-white/[0.06] py-4 pl-12 pr-4 text-sm text-slate-50 outline-none transition focus:border-cyan/60 focus:bg-white/[0.09] focus:shadow-glow"
      />
    </label>
  );
}
