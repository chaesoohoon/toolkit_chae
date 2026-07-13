import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta.jsx';

export default function NotFoundPage() {
  return (
    <div className="page-shell flex min-h-[62vh] items-center justify-center">
      <PageMeta title="페이지를 찾을 수 없습니다" />
      <section className="max-w-xl text-center">
        <p className="text-sm font-bold text-blue-300">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">요청한 페이지를 찾을 수 없습니다.</h1>
        <p className="mt-5 text-sm leading-7 text-slate-400">주소가 바뀌었거나 삭제된 링크일 수 있습니다. 홈이나 도구 모음에서 필요한 자료를 다시 찾아보세요.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link className="btn-primary" to="/"><ArrowLeft className="h-4 w-4" />홈으로</Link>
          <Link className="btn-outline" to="/tools"><Search className="h-4 w-4" />도구 모음</Link>
        </div>
      </section>
    </div>
  );
}
