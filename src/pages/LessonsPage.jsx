import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import Chips from '../components/learn/Chips.jsx';
import LessonCard from '../components/learn/LessonCard.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import CopyButton from '../components/CopyButton.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { lessonFields, lessons } from '../data/lessons.js';
import { shortNotes } from '../data/shortNotes.js';
import useLessonProgress from '../hooks/useLessonProgress.js';

const fieldNotes = {
  포토샵: '사진을 겹치고, 가리고, 섞어요.', 일러스트: '점과 선으로 크게 키워도 깨지지 않는 그림을 그려요.', '책 만들기': '인디자인으로 만든 책을 종이와 전자책으로 내요.',
  영상: '자막, 더빙, 움직임을 넣어요.', AI: '원하는 그림과 글이 나오게 부탁해요.', 웹: '코드를 몰라도 내 사이트를 만들고 공개해요.', 실무: '공모전처럼 끝까지 제출하는 연습이에요.',
};

export default function LessonsPage() {
  const [params, setParams] = useSearchParams();
  const field = lessonFields.includes(params.get('field')) ? params.get('field') : '전체';
  const { countDone } = useLessonProgress();
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (!target) return;
    if (target.tagName === 'DETAILS') target.open = true;
    target.scrollIntoView({ block: 'start' });
  }, [hash]);

  const shown = field === '전체' ? lessonFields : [field];
  const chips = [['전체', '전체', lessons.length], ...lessonFields.map((name) => [name, name, lessons.filter((lesson) => lesson.field === name).length])];

  return (
    <div className="page-shell">
      <PageMeta title="수업 따라 하기" description="채수훈 클래스 수업 실습을 메뉴와 단축키, 확인할 화면까지 한 단계씩 따라 하는 페이지" />
      <PageHead title="수업 따라 하기">수업에서 만든 것을 처음부터 다시 만들어 봐요. 한 단계를 끝낼 때마다 체크하면 다음에 그 자리부터 이어서 할 수 있어요.</PageHead>
      <Chips label="분야 고르기" items={chips} active={field} onChange={(value) => setParams(value === '전체' ? {} : { field: value }, { replace: true })} />
      {shown.map((name) => (
        <section key={name} className="field-block" aria-labelledby={`field-${name}`}>
          <div className="field-head"><h2 id={`field-${name}`}>{name}</h2><p>{fieldNotes[name]}</p></div>
          <div className="lesson-grid">{lessons.filter((lesson) => lesson.field === name).map((lesson) => <LessonCard key={lesson.id} lesson={lesson} done={countDone(lesson)} />)}</div>
        </section>
      ))}
      {field === '전체' && (
        <section id="notes" className="field-block scroll-mt-24" aria-labelledby="notes-title">
          <div className="field-head"><h2 id="notes-title">짧은 수업 노트</h2><p>5분이면 읽고 바로 써 볼 수 있어요.</p></div>
          <div className="note-list">
            {shortNotes.map((note) => (
              <details key={note.id} id={note.id}>
                <summary><span className="note-field">{note.field}</span>{note.title}</summary>
                <div className="note-body">
                  <ol>{note.actions.map((action) => <li key={action}>{action}</li>)}</ol>
                  <p className="note-check"><b>이러면 됐어요.</b> {note.check}</p>
                  <pre>{note.prompt}</pre>
                  <CopyButton text={note.prompt} className="btn-outline" />
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
