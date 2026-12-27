import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import Chips from '../components/learn/Chips.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { renderPrompt, workbenchExamples, workbenchModes } from '../data/workbench.js';

const KEY = 'chae-toolkit.workbench.v1';
const emptyMode = { values: {}, edited: null };

function load() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY));
    if (saved && workbenchModes[saved.mode] && saved.modes) return { mode: saved.mode, modes: saved.modes };
  } catch { /* 저장된 것이 없으면 빈칸으로 시작한다 */ }
  return { mode: 'image', modes: {} };
}

export default function PromptMakerPage() {
  const [state, setState] = useState(load);
  const { mode } = state;
  const spec = workbenchModes[mode];
  const { values, edited } = state.modes[mode] || emptyMode;
  const made = renderPrompt(mode, values);
  const result = edited ?? made;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 저장 없이도 쓸 수 있다 */ }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [state]);

  const patch = (change) => setState((current) => ({ ...current, modes: { ...current.modes, [mode]: { ...(current.modes[mode] || emptyMode), ...change } } }));
  const setField = (key, text) => patch({ values: { ...values, [key]: text } });
  const useExample = (list) => patch({ values: Object.fromEntries(spec.fields.map(([key], index) => [key, list[index]])), edited: null });

  return (
    <div className="page-shell">
      <PageMeta title="프롬프트 만들기" description="빈칸을 채우면 AI에게 그대로 붙여넣을 수 있는 부탁 글을 만들어 주는 도구" />
      <PageHead title="프롬프트 만들기">빈칸을 채우면 AI에게 붙여넣을 글이 바로 만들어져요. 적은 내용은 이 브라우저에만 저장돼요.</PageHead>
      <Chips label="만들 것 고르기" items={Object.entries(workbenchModes).map(([id, item]) => [id, item.label])} active={mode} onChange={(next) => setState((current) => ({ ...current, mode: next }))} />
      <div className="maker">
        <form onSubmit={(event) => event.preventDefault()}>
          <p className="maker-intro">{spec.intro}</p>
          <div className="maker-examples"><span>보기로 채워 보기</span>{Object.entries(workbenchExamples[mode]).map(([id, [name, list]]) => <button key={id} type="button" onClick={() => useExample(list)}>{name}</button>)}</div>
          {spec.fields.map(([key, label, placeholder, rows]) => (
            <label key={`${mode}-${key}`} className="field-label">{label}
              {rows > 1
                ? <textarea rows={rows + 1} value={values[key] || ''} placeholder={placeholder} onChange={(event) => setField(key, event.target.value)} />
                : <input value={values[key] || ''} placeholder={placeholder} onChange={(event) => setField(key, event.target.value)} />}
            </label>
          ))}
          <button type="button" className="btn-state" disabled={!made && !edited} onClick={() => patch(emptyMode)}>입력 비우기</button>
        </form>
        <section className="maker-result" aria-labelledby="maker-title">
          <h2 id="maker-title">완성된 글</h2>
          <textarea aria-label="완성된 프롬프트. 직접 고칠 수 있어요" value={result} placeholder="빈칸을 하나만 채워도 여기에 글이 나타나요." onChange={(event) => patch({ edited: event.target.value })} />
          <p className="maker-count">{result.length}자{edited !== null && edited !== made && <button type="button" onClick={() => patch({ edited: null })}>입력 내용으로 다시 만들기</button>}</p>
          {result ? <CopyButton text={result} label="글 복사하기" className="w-full" /> : <button type="button" className="btn-primary w-full" disabled>글 복사하기</button>}
          <div className="maker-links">
            <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">챗GPT 열기 <ExternalLink className="h-4 w-4" /></a>
            <a href="https://gemini.google.com/" target="_blank" rel="noreferrer">제미나이 열기 <ExternalLink className="h-4 w-4" /></a>
            {mode !== 'image' && <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer">AI 스튜디오 열기 <ExternalLink className="h-4 w-4" /></a>}
          </div>
        </section>
      </div>
      <section className="link-row">
        <Link to="/prompts"><b>완성된 프롬프트 모음</b><span>수업에서 쓴 프롬프트를 골라 복사해요.</span></Link>
        <Link to="/ai-now#skills"><b>AI에게 잘 부탁하는 법</b><span>나쁜 부탁과 좋은 부탁을 나란히 봐요.</span></Link>
      </section>
    </div>
  );
}
