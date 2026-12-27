import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta.jsx';

export default function NotFoundPage() {
  return (
    <div className="page-shell flex min-h-[62vh] items-center justify-center">
      <PageMeta title="페이지를 찾을 수 없어요" />
      <section className="max-w-xl text-center">
        <h1 className="mt-4 text-3xl font-extrabold text-ink md:text-5xl">이 페이지를 찾을 수 없어요</h1>
        <p className="mt-5 text-sm leading-7 text-muted">주소가 바뀌었을 수 있어요. 실습 목록이나 위쪽 검색에서 다시 찾아보세요.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link className="btn-primary" to="/"><ArrowLeft className="h-4 w-4" />홈으로</Link>
          <Link className="btn-outline" to="/class"><Search className="h-4 w-4" />실습 목록</Link>
        </div>
      </section>
    </div>
  );
}
