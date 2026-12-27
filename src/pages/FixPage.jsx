import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import Chips from '../components/learn/Chips.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { aiSkills } from '../data/aiNow.js';
import { fixes, fixPrograms } from '../data/fixes.js';
import { getLesson } from '../data/lessons.js';

const askPrompt = aiSkills.find((skill) => skill.id === 'screenshot').prompt;
const clean = (text) => text.normalize('NFKC').toLocaleLowerCase('ko-KR').replace(/\s+/g, '');

export function FixAnswer({ fix }) {
  const lesson = fix.lesson && getLesson(fix.lesson);
  return (
    <div className="fix-answer">
      <ol>{fix.a.map((line) => <li key={line}>{line}</li>)}</ol>
      {fix.prompt && <><pre>{fix.prompt}</pre><CopyButton text={fix.prompt} className="btn-outline" /></>}
      {lesson && <p className="fix-lesson">처음부터 해 보려면 <Link to={`/class/${lesson.id}`}>{lesson.title}</Link></p>}
    </div>
  );
}

export default function FixPage() {
  const [params] = useSearchParams();
  const target = params.get('id');
  const [query, setQuery] = useState(params.get('q') || '');
  const [program, setProgram] = useState('전체');
  const [open, setOpen] = useState(() => new Set(target ? [target] : []));

  useEffect(() => {
    if (!target) return;
    setOpen(new Set([target]));
    document.getElementById(target)?.scrollIntoView({ block: 'center' });
  }, [target]);

  const list = useMemo(() => {
    const words = query.split(/\s+/).map(clean).filter(Boolean);
    return fixes
      .filter((fix) => program === '전체' || fix.program === program)
      .filter((fix) => { const text = clean(`${fix.q}${fix.tags}${fix.program}${fix.a.join('')}`); return words.every((word) => text.includes(word)); })
      .sort((a, b) => Number(Boolean(b.top)) - Number(Boolean(a.top)));
  }, [query, program]);

  const toggle = (id, on) => setOpen((current) => { const next = new Set(current); if (on) next.add(id); else next.delete(id); return next; });

  return (
    <div className="page-shell narrow-shell">
      <PageMeta title="막혔을 때" description="포토샵, 일러스트, 영상, AI, 웹에서 막히는 증상으로 해결 방법을 찾는 페이지" />
      <PageHead title="어디서 막혔나요?">화면에 보이는 그대로 적어 보세요. 위에서부터 하나씩 확인하면 돼요.</PageHead>
      <label className="big-search"><Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only">증상 검색</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예) 사라졌어요, 흐릿해요, 단축키" /></label>
      <Chips label="프로그램 고르기" items={fixPrograms} active={program} onChange={setProgram} />
      <p className="result-count" role="status">{query || program !== '전체' ? `${list.length}개를 찾았어요` : '자주 묻는 것부터 보여요'}</p>
      <div className="fix-list">
        {list.map((fix) => (
          <details key={fix.id} id={fix.id} open={open.has(fix.id)} onToggle={(event) => toggle(fix.id, event.currentTarget.open)}>
            <summary><span className="fix-q">{fix.q}</span><span className="fix-program">{fix.program}</span></summary>
            <FixAnswer fix={fix} />
          </details>
        ))}
      </div>
      <section className="ask-box">
        <h2>{list.length ? '그래도 안 되면 화면을 찍어 AI에게 물어봐요' : '여기에는 없어요. 화면을 찍어 AI에게 물어봐요'}</h2>
        <p>레이어 패널까지 보이게 캡처하고, 빈칸을 채워 챗GPT나 클로드에 같이 붙여요. 카톡 창과 이름은 가려요.</p>
        <pre>{askPrompt}</pre>
        <CopyButton text={askPrompt} label="질문 복사" />
      </section>
    </div>
  );
}
