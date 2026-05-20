import { SearchX } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-6 py-14 text-center">
      <SearchX className="mx-auto mb-4 h-10 w-10 text-muted" />
      <p className="text-lg font-bold text-slate-100">아직 등록된 자료가 없습니다.</p>
      <p className="mt-2 text-sm text-muted">다른 키워드로 검색해보세요.</p>
    </div>
  );
}
