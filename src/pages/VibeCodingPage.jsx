import { ArrowRight, CheckCircle2, Code2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import ContactCTA from '../components/ContactCTA.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { tools } from '../data/tools.js';
import CopyButton from '../components/CopyButton.jsx';
import { publishChecks, vibeNotes, vibeSteps } from '../data/vibeGuide.js';

const toolIds = ['chatgpt', 'gemini', 'google-ai-studio', 'github', 'vercel', 'codex', 'figma-ai'];
const workflow = ['아이디어 정리', '화면 기획', 'AI Studio에서 초안 제작', 'GitHub 저장', 'Vercel 배포', 'Codex로 수정', '테스트 및 재배포'];
const lessons = [
  ['Google AI Studio로 웹앱 만들기', '화면 목적, 대상 사용자, 필요한 기능을 먼저 정리한 뒤 실행 가능한 초안을 만듭니다.'],
  ['코드 파일 내려받기', '프로젝트 전체 파일과 폴더 구조를 유지한 채 내려받고, 실행 방법을 함께 확인합니다.'],
  ['GitHub 저장소 생성', '프로젝트 이름과 공개 범위를 확인하고 첫 버전을 원격 저장소에 보관합니다.'],
  ['Vercel 배포', '저장소를 연결해 빌드하고, 상세 주소 새로고침과 모바일 화면까지 확인합니다.'],
  ['기존 웹앱을 Codex로 수정', '저장소 경로, 원하는 결과, 유지해야 할 기능, 검증 방법을 구체적으로 알려줍니다.'],
  ['오류 수정 요청법', '오류 메시지와 재현 순서, 기대 결과를 함께 전달해 원인을 좁힙니다.'],
  ['API 키와 환경변수 관리', '비밀값은 코드에 적지 않고 .env와 배포 환경변수로 분리합니다.'],
  ['모바일 반응형 확인', '390px, 768px, 데스크톱에서 메뉴·카드·폼·긴 제목을 직접 확인합니다.'],
  ['빌드 오류 해결 흐름', '오류 첫 줄, 관련 파일, 의존성, 환경변수를 순서대로 확인하고 수정 후 다시 빌드합니다.'],
];

export default function VibeCodingPage() {
  const featuredTools = toolIds.map((id) => tools.find((tool) => tool.id === id)).filter(Boolean);

  return (
    <div className="page-shell">
      <PageMeta title="바이브코딩" description="비개발자도 AI Studio, GitHub, Vercel, Codex를 연결해 웹앱을 기획하고 배포하는 실전 학습 페이지" />
      <section className="page-hero">
        <h1>아이디어를 웹앱으로 만들고<br className="hidden sm:block" /> 직접 배포하는 전체 흐름</h1>
        <p>바이브코딩은 AI에게 코드를 맡기는 데서 끝나지 않습니다. 사람이 기획하고, 화면을 확인하고, 오류와 보안을 검토한 뒤 다시 배포하는 실전 제작 방식입니다.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn-primary" href="#workflow">작업 흐름 보기 <ArrowRight className="h-4 w-4" /></a>
          <Link className="btn-outline" to="/contact">바이브코딩 교육 문의</Link>
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle title="처음이라면 이 네 단계만 따라와요" description="한 단계가 끝날 때마다 됐는지 확인하고 다음으로 넘어가요." />
        <ol className="vibe-steps">
          {vibeSteps.map((step, index) => (
            <li key={step.title}>
              <h3><span aria-hidden="true">{index + 1}</span>{step.title}</h3>
              <p className="vibe-intro">{step.intro}</p>
              <ul className="step-do">{step.actions.map((action) => <li key={action}>{action}</li>)}</ul>
              <div className="step-prompt"><p>AI에게 이렇게 부탁해요</p><pre>{step.prompt}</pre><CopyButton text={step.prompt} className="btn-outline" /></div>
              <p className="note-check"><b>이러면 됐어요.</b> {step.done}</p>
            </li>
          ))}
        </ol>
        <div className="link-row"><Link to="/projects"><b>직접 만들어 볼 과제 6개</b><span>포트폴리오, 퍼즐 게임, 신청 페이지가 있어요.</span></Link><Link to="/prompt-maker"><b>내 프로젝트에 맞는 글 만들기</b><span>빈칸을 채우면 부탁하는 글이 돼요.</span></Link></div>
      </section>

      <section className="section-gap">
        <SectionTitle title="비개발자도 활용할 수 있는 이유" description="코드를 모두 외우는 대신 목표와 조건을 명확히 설명하고, 결과를 읽고 확인하는 역량에 집중합니다." />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['기획이 출발점', '누가 왜 쓰는지, 첫 화면에서 무엇을 해야 하는지 정리하면 AI가 만든 초안의 품질이 달라집니다.'],
            ['디자인 판단이 중요', '레이아웃, 정보 위계, 모바일 가독성은 사람이 실제 화면을 보며 판단해야 합니다.'],
            ['검증은 생략 불가', 'AI가 만든 코드도 링크, 오류, 접근성, 비밀키, 빌드와 배포 상태를 직접 확인해야 합니다.'],
          ].map(([title, text]) => (
            <article key={title} className="card p-5"><ShieldCheck className="h-6 w-6 text-accent" /><h2 className="mt-4 text-lg font-bold text-ink">{title}</h2><p className="mt-3 text-sm leading-7 text-muted">{text}</p></article>
          ))}
        </div>
      </section>

      <section id="workflow" className="section-gap scroll-mt-24">
        <SectionTitle title="기획부터 테스트·재배포까지" />
        <ol className="workflow-grid">
          {workflow.map((step, index) => (
            <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>
          ))}
        </ol>
      </section>

      <section className="section-gap">
        <SectionTitle title="주요 도구와 역할" description="한 도구로 모든 일을 처리하지 않고, 각 단계에 맞는 역할로 연결합니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool) => (
            <Link key={tool.id} to={`/tools/${tool.id}`} className="card p-5">
              <span className="text-2xl" aria-hidden="true">{tool.icon}</span>
              <h2 className="mt-4 font-bold text-ink">{tool.name}</h2>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{tool.useCase}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <SectionTitle title="실전 콘텐츠" description="작업 중 막힌 지점을 찾아 짧게 복습할 수 있도록 단계별로 나눴습니다." />
        <div className="grid gap-3 md:grid-cols-2">
          {lessons.map(([title, text], index) => (
            <article key={title} className="step-card">
              <span className="step-number">{index + 1}</span>
              <div><h2 className="font-bold text-ink">{title}</h2><p className="mt-2 text-sm leading-7 text-muted">{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gap rounded-lg border border-warn/20 bg-warn/[0.06] p-5 md:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink"><CheckCircle2 className="h-5 w-5 text-warn" />사람이 반드시 확인할 항목</h2>
        <ul className="mt-4 grid gap-3 text-sm leading-7 text-soft md:grid-cols-2">
          {['화면의 목적과 정보 순서', '모바일 메뉴와 긴 제목', '내부 링크와 존재하지 않는 주소', '콘솔 오류와 빌드 결과', 'API 키와 개인정보 노출', '외부 서비스의 최신 정책과 요금'].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-warn" />{item}</li>)}
        </ul>
      </section>

      <section className="section-gap lesson-end">
        <h2>공개하기 전에 이것을 확인해요</h2>
        <ul>{publishChecks.map((item) => <li key={item}><CheckCircle2 className="h-5 w-5" aria-hidden="true" />{item}</li>)}</ul>
      </section>

      <section className="section-gap">
        <SectionTitle title="만들다 자주 찾는 것" />
        <div className="link-row !mt-0">{vibeNotes.slice(1).map(([title, text, to]) => <Link key={title} to={to}><b>{title}</b><span>{text}</span></Link>)}</div>
      </section>

      <div className="section-gap"><ContactCTA title="바이브코딩 수업과 웹앱 제작 흐름이 필요하신가요?" /></div>
    </div>
  );
}
