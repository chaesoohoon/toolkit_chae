import { ArrowRight, BriefcaseBusiness, GraduationCap, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

const fields = [
  ['AI 활용', 'ChatGPT, Gemini, Flow, NotebookLM을 기획·자료정리·콘텐츠 제작 흐름에 연결합니다.'],
  ['그래픽디자인', 'Photoshop, Illustrator, InDesign으로 브랜딩, 편집, 합성, 포트폴리오 결과물을 만듭니다.'],
  ['영상 제작', 'Premiere Pro, After Effects, Vrew를 활용해 숏폼과 강의 영상을 완성합니다.'],
  ['바이브코딩', 'AI Studio, GitHub, Vercel, Codex로 웹앱을 만들고 수정·배포하는 과정을 교육합니다.'],
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <PageMeta title="채수훈 소개" />
      <section className="page-hero">
        <p className="eyebrow"><GraduationCap className="h-4 w-4" /> Instructor</p>
        <h1>기능 설명을 넘어<br className="hidden sm:block" /> 다시 혼자 만들 수 있는 수업</h1>
        <p>디자인 실무와 교육 경험을 바탕으로 AI, 그래픽디자인, 영상 제작, 바이브코딩을 결과물 중심으로 교육합니다.</p>
        <Link className="btn-primary mt-7" to="/contact">교육 문의하기 <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="section-gap grid gap-4 lg:grid-cols-3">
        <article className="card p-6 lg:col-span-2">
          <BriefcaseBusiness className="h-7 w-7 text-blue-300" />
          <h2 className="mt-5 text-2xl font-bold text-white">15년 이상의 디자인 실무 및 교육 경험</h2>
          <p className="mt-4 text-sm leading-8 text-slate-300">그래픽디자인, 브랜딩, 편집, 영상 제작을 교육해 왔으며, 생성형 AI와 바이브코딩 도구를 기존 디자인 수업의 작업 흐름에 연결하고 있습니다. 과도한 성과 표현보다 수강생이 실제로 완성할 결과와 작업 과정을 중요하게 봅니다.</p>
        </article>
        <article className="card p-6">
          <Layers3 className="h-7 w-7 text-mint" />
          <h2 className="mt-5 text-xl font-bold text-white">결과물 중심 실습</h2>
          <p className="mt-4 text-sm leading-8 text-slate-400">프로그램 기능을 나열하기보다 기획, 소스 제작, 편집, 검토, 제출까지 하나의 흐름으로 연습합니다.</p>
        </article>
      </section>

      <section className="section-gap">
        <SectionTitle eyebrow="Teaching Fields" title="주요 교육 분야" />
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map(([title, text]) => <article key={title} className="card p-5"><h2 className="text-lg font-bold text-white">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}
        </div>
      </section>

      <section className="section-gap grid gap-8 border-y border-white/10 py-10 md:grid-cols-2">
        <div><h2 className="text-2xl font-bold text-white">수업 방식</h2><p className="mt-4 text-sm leading-8 text-slate-300">설명, 따라 하기, 개별 결과물 제작, 오류 수정, 최종 검토를 한 흐름으로 구성합니다. 수업이 끝난 뒤에도 스스로 다시 만들 수 있도록 사용 순서와 실수 포인트를 함께 정리합니다.</p></div>
        <div><h2 className="text-2xl font-bold text-white">수강생이 얻는 결과</h2><p className="mt-4 text-sm leading-8 text-slate-300">완성한 결과물뿐 아니라 작업 브리프, 프롬프트, 편집 파일, 배포 주소, 포트폴리오 설명처럼 다음 작업에도 다시 활용할 수 있는 제작 구조를 남깁니다.</p></div>
      </section>

      <div className="section-gap"><ContactCTA title="교육과정과 실무 프로젝트를 함께 설계해 보세요." /></div>
    </div>
  );
}
