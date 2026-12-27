import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { agentRules, agents } from '../data/agents.js';
import { checkedAt } from '../data/aiNow.js';
import { Official } from './AiNowPage.jsx';

export default function AgentsPage() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }); }, [hash]);
  return (
    <div className="page-shell">
      <PageMeta title="AI 비서: 듀엣, 닷츠, 뮤즈, 피클" description="내 일을 대신해 주는 AI 비서 다섯 가지를 무료 여부, 나이, 연결되는 앱, 수업에서 쓸 일로 비교했어요." />
      <PageHead title="내 일을 대신하는 AI 비서">챗봇은 물어보면 답하고, 비서는 맡기면 일을 해 놓아요. 요즘 나온 다섯 가지를 {checkedAt}에 공식 안내로 확인했어요. 매주 바뀌는 분야라 쓰기 전에 공식 안내를 한 번 더 봐요. 대부분 만 18세부터라 미성년 수강생은 거의 쓸 수 없어요.</PageHead>

      <div className="agent-table" role="region" aria-label="비서 비교표" tabIndex="0">
        <table><thead><tr><th scope="col">이름</th><th scope="col">무료로 시작</th><th scope="col">나이</th><th scope="col">이럴 때 골라요</th></tr></thead>
          <tbody>{agents.map((agent) => <tr key={agent.id}><th scope="row"><a href={`#${agent.id}`} onClick={(event) => { event.preventDefault(); document.getElementById(agent.id).scrollIntoView({ block: 'start' }); }}>{agent.name}</a><small>{agent.maker}</small></th><td><span className={agent.free ? 'plan' : 'plan is-paid'}>{agent.free ? '돼요' : '유료만'}</span></td><td data-label="나이">{agent.age}</td><td data-label="이럴 때">{agent.uses[0]}</td></tr>)}</tbody></table>
      </div>

      <section className="agent-rules" aria-labelledby="agent-rules"><h2 id="agent-rules"><ShieldCheck className="h-6 w-6" aria-hidden="true" />연결하기 전에 꼭 봐요</h2><ol>{agentRules.map(([title, body]) => <li key={title}><b>{title}</b><span>{body}</span></li>)}</ol></section>

      <div className="agent-list">
        {agents.map((agent) => (
          <article key={agent.id} id={agent.id}>
            <header><h2>{agent.name}<small>{agent.official}, {agent.maker}</small></h2><p>{agent.does}</p></header>
            <div className="agent-body">
              <div><h3>수업에서 이렇게</h3><ul>{agent.uses.map((use) => <li key={use}>{use}</li>)}</ul><h3>시작하기</h3><ol>{agent.start.map((line) => <li key={line}>{line}</li>)}</ol></div>
              <div>
                <dl><div><dt>요금</dt><dd>{agent.plan}</dd></div><div><dt>나이</dt><dd>{agent.age}</dd></div><div><dt>쓰는 곳</dt><dd>{agent.where}</dd></div><div><dt>연결</dt><dd>{agent.links}</dd></div></dl>
                <p className="step-stuck"><b>조심할 점</b> {agent.care}</p>
              </div>
            </div>
            <div className="step-prompt"><p>처음 맡겨 볼 말</p><pre>{agent.say}</pre><div className="guide-links"><CopyButton text={agent.say} label="복사" className="btn-outline" />{agent.urls.map(([label, url]) => <Official key={url} url={url}>{label}</Official>)}</div></div>
          </article>
        ))}
      </div>
      <Link className="big-next" to="/claude-chatgpt"><span><strong>클로드와 챗GPT 활용법</strong>수업에서 하는 일마다 누를 곳과 붙여넣을 글을 모았어요.</span><ArrowRight className="h-6 w-6" aria-hidden="true" /></Link>
    </div>
  );
}
