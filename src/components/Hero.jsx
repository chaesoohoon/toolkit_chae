import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';

const programs = ['ChatGPT', 'Photoshop', 'Premiere Pro', 'Vrew', 'NotebookLM', 'AI Studio', 'GitHub', 'Vercel', 'Codex'];

export default function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="max-w-5xl">
        <div className="flex flex-wrap gap-2">
          <Badge variant="cyan">15년+ 디자인 실무·교육 경험</Badge>
          <Badge variant="success">수업 기반 실전 아카이브</Badge>
        </div>
        <p className="mt-8 text-sm font-bold text-blue-300">채수훈 클래스 툴킷</p>
        <h1 id="home-title">AI부터 디자인, 영상,<br className="hidden sm:block" /> 바이브코딩까지</h1>
        <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-slate-200 md:text-xl">수업에서 배운 내용을 실제 작업으로 연결하는 실전 툴킷</p>
        <p className="mt-3 max-w-3xl text-base leading-8 text-slate-400">도구 소개에 그치지 않고 사용 순서, 실수 포인트, 프롬프트, 작업 레시피까지 한곳에서 확인하세요.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href="#core-content">핵심 콘텐츠 둘러보기 <ArrowDown className="h-4 w-4" /></a>
          <a className="btn-outline" href="#learning-fields">분야별 학습 시작 <ArrowRight className="h-4 w-4" /></a>
          <Link className="btn-outline" to="/contact"><Mail className="h-4 w-4" />채수훈에게 문의하기</Link>
        </div>
      </div>
      <div className="program-strip" aria-label="주요 수업 프로그램">
        {programs.map((program) => <span key={program}>{program}</span>)}
      </div>
    </section>
  );
}
