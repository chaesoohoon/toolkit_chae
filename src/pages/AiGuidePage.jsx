import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import Chips from '../components/learn/Chips.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { guideFacts, guideJobs, guideNews, guidePick, guideRelay } from '../data/aiGuide.js';
import { checkedAt } from '../data/aiNow.js';
import { Official } from './AiNowPage.jsx';

export const whoName = { claude: '클로드', chatgpt: '챗GPT', both: '둘 다' };
export function Who({ who }) { return <span className={`who who-${who}`}>{whoName[who]}</span>; }

export default function AiGuidePage() {
  const [params, setParams] = useSearchParams();
  const [who, setWho] = useState('모두 보기');
  const shown = guideJobs.filter((job) => who === '모두 보기' || job.who === 'both' || whoName[job.who] === who);
  const job = shown.find((item) => item.id === params.get('job')) || shown[0];
  const open = (id) => setParams({ job: id }, { replace: true, preventScrollReset: true });

  return (
    <div className="page-shell">
      <PageMeta title="클로드와 챗GPT 활용법" description="쇼츠 대본, 캐릭터 그림, 웹 시안, 공모전 표까지. 수업에서 하는 일마다 클로드와 챗GPT를 어떻게 쓰는지 정리했어요." />
      <PageHead title="클로드와 챗GPT, 이럴 때 이렇게">수업에서 진짜로 하는 일 {guideJobs.length}가지로 골랐어요. 누를 곳, 붙여넣을 글, 조심할 점까지 한 번에 봐요. {checkedAt}에 두 회사의 공식 안내를 확인했어요.</PageHead>

      <Chips label="어느 AI" items={['모두 보기', '클로드', '챗GPT']} active={who} onChange={setWho} />
      <div className="guide">
        <ul className="guide-list">{shown.map((item) => <li key={item.id}><button type="button" aria-pressed={item.id === job.id} onClick={() => { open(item.id); if (window.innerWidth < 1024) document.getElementById('guide-job').scrollIntoView({ block: 'start' }); }}><Who who={item.who} /><strong>{item.title}</strong></button></li>)}</ul>
        <article id="guide-job" className="guide-job" aria-live="polite">
          <p className="guide-tool"><Who who={job.who} />{job.tool}<span className={job.plan === '유료' ? 'plan is-paid' : 'plan'}>{job.plan}</span></p>
          <h2>{job.title}</h2>
          <p className="guide-get">받는 것: <b>{job.get}</b></p>
          <ol className="guide-how">{job.how.map((line) => <li key={line}>{line}</li>)}</ol>
          <div className="step-prompt"><p>그대로 붙여넣고 [ ]만 바꿔요</p><pre>{job.prompt}</pre><CopyButton text={job.prompt} className="btn-outline" /></div>
          <p className="step-stuck"><b>조심할 점</b> {job.care}</p>
          <div className="guide-links">{job.link && <Link className="btn-outline" to={job.link[0]}>{job.link[1]}</Link>}<Official url={job.url} /></div>
        </article>
      </div>

      <section className="now-section">
        <h2>무엇을 어디에 시킬까요?</h2>
        <p className="now-lead">누가 더 똑똑한지가 아니라, 지금 되는 기능이 다른 것만 적었어요.</p>
        <ul className="pick-list">{guidePick.map(([when, to, why]) => <li key={when}><span>{when}</span><Who who={to} /><small>{why}</small></li>)}</ul>
      </section>

      <section className="now-section">
        <h2>넷이 이어 달리면 쇼츠 한 편</h2>
        <ol className="relay">{guideRelay.map(([name, does, pass], index) => <li key={name}><b>{name}</b><p>{does}</p><small>{pass}</small>{index < guideRelay.length - 1 && <ArrowRight className="h-5 w-5" aria-hidden="true" />}</li>)}</ol>
        <Link className="btn-outline mt-5" to="/class/pr-quote-shorts">명언 쇼츠 실습 따라 하기</Link>
      </section>

      <section className="now-section">
        <h2>무료로 어디까지 되나요?</h2>
        <div className="fact-grid">{guideFacts.map((fact) => <article key={fact.who}><h3><Who who={fact.who} /></h3><dl><div><dt>무료</dt><dd>{fact.free}</dd></div><div><dt>유료</dt><dd>{fact.paid}</dd></div><div><dt>나이</dt><dd>{fact.age}</dd></div><div><dt>한국어</dt><dd>{fact.korean}</dd></div></dl><Official url={fact.source}>공식 요금 안내</Official></article>)}</div>
      </section>

      <section className="now-section">
        <h2>올해 하반기에 바뀐 것</h2>
        <ul className="change-list">{guideNews.map((item) => <li key={item.title}><Who who={item.who} /><div><h3>{item.title}</h3><p>{item.body}</p></div><Official url={item.url} /></li>)}</ul>
      </section>
      <Link className="big-next" to="/ai-agents"><span><strong>내 일을 대신하는 AI 비서</strong>듀엣, 닷츠, 뮤즈, 피클을 비교해 봐요.</span><ArrowRight className="h-6 w-6" aria-hidden="true" /></Link>
    </div>
  );
}
