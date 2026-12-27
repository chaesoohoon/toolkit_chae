import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { aiChanges, aiRules, aiSkills, checkedAt, toolTips } from '../data/aiNow.js';
import { tools } from '../data/tools.js';

const sections = [['changes', '지금 달라진 것'], ['tips', '도구별 꿀팁'], ['skills', 'AI에게 잘 부탁하는 법'], ['rules', '지켜야 할 것']];
const tagClass = { '사라짐': 'is-gone', '새로 나옴': 'is-new', '이름 바뀜': 'is-renamed' };

export function Official({ url, children = '공식 안내' }) {
  if (!url) return null;
  return <a className="official" href={url} target="_blank" rel="noreferrer">{children}<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only"> 새 창</span></a>;
}

export default function AiNowPage() {
  const { hash } = useLocation();
  const [params] = useSearchParams();
  const asked = params.get('tool');
  const [allChanges, setAllChanges] = useState(false);
  const [toolId, setToolId] = useState(toolTips[0].id);
  const tool = toolTips.find((item) => item.id === toolId);

  useEffect(() => {
    if (toolTips.some((item) => item.id === asked)) setToolId(asked);
  }, [asked]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash, asked]);

  return (
    <div className="page-shell">
      <PageMeta title="AI 최신 정보와 꿀팁" description="공식 안내를 확인하고 쉬운 말로 정리한 AI 도구 변경 소식, 도구별 꿀팁, 잘 부탁하는 법" />
      <PageHead title="AI 최신 정보와 꿀팁">회사들의 공식 안내를 {checkedAt}에 읽고 수업에 필요한 것만 골랐어요. 요금과 무료 횟수는 자주 바뀌어서 숫자를 적지 않았어요.</PageHead>
      <nav className="jump-nav" aria-label="이 페이지 내용">{sections.map(([id, label]) => <Link key={id} to={`#${id}`}>{label}</Link>)}</nav>

      <section id="changes" className="now-section">
        <h2>지금 달라진 것</h2>
        <p className="now-lead">예전 강의나 블로그와 화면이 다르면 여기부터 봐요.</p>
        <ul className="change-list">
          {(allChanges ? aiChanges : aiChanges.slice(0, 6)).map((item) => (
            <li key={item.id}>
              <span className={`change-tag ${tagClass[item.tag] || ''}`}>{item.tag}</span>
              <div><h3>{item.title}</h3><p>{item.body}</p><p className="change-todo"><b>이렇게 해요.</b> {item.todo}</p></div>
              <Official url={item.url}>{item.source}</Official>
            </li>
          ))}
        </ul>
        {!allChanges && <button type="button" className="btn-outline mt-5" onClick={() => setAllChanges(true)}>달라진 것 {aiChanges.length - 6}개 더 보기</button>}
      </section>

      <section id="tips" className="now-section">
        <h2>도구별 꿀팁</h2>
        <p className="now-lead">쓰는 도구를 눌러 보세요.</p>
        <div className="tool-tips">
          <div className="tool-tabs" role="group" aria-label="도구 고르기">{toolTips.map((item) => <button key={item.id} type="button" aria-pressed={item.id === toolId} onClick={() => setToolId(item.id)}>{item.name}</button>)}</div>
          <article className="tool-tip-panel" aria-live="polite">
            <h3>{tool.name}</h3>
            <p className="tool-good">{tool.good} 좋아요.</p>
            <ol>{tool.tips.map(([title, body, url]) => <li key={title}><b>{title}</b><p>{body}</p><Official url={url} /></li>)}</ol>
            {tool.care && <p className="tool-care"><b>조심할 점</b> {tool.care}</p>}
            {tools.some((item) => item.id === tool.id) && <Link className="btn-outline" to={`/tools/${tool.id}`}>{tool.name} 자세히 보기</Link>}
          </article>
        </div>
      </section>

      <section id="skills" className="now-section">
        <h2>AI에게 잘 부탁하는 법</h2>
        <p className="now-lead">도구가 바뀌어도 계속 쓰는 기술이에요. 첫 번째 것부터 하나씩 써 봐요.</p>
        <div className="skill-grid">
          {aiSkills.map((skill) => (
            <article key={skill.id} id={skill.id}>
              <h3>{skill.title}</h3>
              <p className="skill-when">{skill.when}</p>
              <dl><div className="is-bad"><dt>아쉬운 부탁</dt><dd>{skill.bad}</dd></div><div className="is-good"><dt>좋은 부탁</dt><dd>{skill.good}</dd></div></dl>
              <details><summary>복사해서 쓰는 글 보기</summary><p className="skill-why">{skill.why}</p><pre>{skill.prompt}</pre><CopyButton text={skill.prompt} label="글 복사하기" className="btn-outline" /></details>
            </article>
          ))}
        </div>
      </section>

      <section id="rules" className="now-section">
        <h2>지켜야 할 것</h2>
        <p className="now-lead">올리거나 팔기 전에 한 번씩 읽어요. 법과 약관은 바뀔 수 있으니 중요한 일은 원문을 확인해요.</p>
        <div className="rule-list">{aiRules.map((rule) => <article key={rule.title}><h3>{rule.title}</h3><p>{rule.body}</p><Official url={rule.url}>{rule.source}</Official></article>)}</div>
      </section>
    </div>
  );
}
