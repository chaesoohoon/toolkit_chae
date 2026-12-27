import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = '검색어를 입력하세요' }) {
  return (
    <label className="relative block w-full">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-accent" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border-2 border-ink bg-card py-4 pl-12 pr-4 text-base text-ink placeholder:text-faint"
      />
    </label>
  );
}
