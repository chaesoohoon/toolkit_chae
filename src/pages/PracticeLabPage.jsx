import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Lab from '../components/lab/index.jsx';
import LessonCard from '../components/learn/LessonCard.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { getLab, labs } from '../data/labs.js';
import { getLesson } from '../data/lessons.js';
import useLessonProgress from '../hooks/useLessonProgress.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function PracticeLabPage() {
  const { id } = useParams();
  const lab = getLab(id);
  const { countDone } = useLessonProgress();
  if (!lab) return <NotFoundPage />;
  const next = labs[(labs.indexOf(lab) + 1) % labs.length];
  const lessons = [...new Set(lab.lessons.map(([lesson]) => lesson))].map(getLesson);
  return (
    <div className="page-shell lab-page">
      <PageMeta title={lab.title} description={lab.summary} />
      <Link to="/practice" className="back-link"><ArrowLeft className="h-4 w-4" />만져 보기 목록</Link>
      <header className="lab-head"><h1>{lab.title}</h1><p>{lab.summary}</p></header>
      <Lab lab={lab} />
      <section className="lab-after"><h2>이제 진짜 프로그램에서</h2><div className="lesson-grid">{lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} done={countDone(lesson)} />)}</div></section>
      <Link className="big-next" to={`/practice/${next.id}`}><span><strong>{next.title}</strong>{next.summary}</span><ArrowRight className="h-6 w-6" aria-hidden="true" /></Link>
    </div>
  );
}
