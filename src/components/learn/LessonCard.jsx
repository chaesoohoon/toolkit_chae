import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import LessonArt from './LessonArt.jsx';

export default function LessonCard({ lesson, done = 0 }) {
  const total = lesson.steps.length;
  const finished = done === total;
  return (
    <Link to={`/class/${lesson.id}`} className="lesson-card group">
      <span className="lesson-card-art"><LessonArt id={lesson.id} />{finished && <span className="lesson-done"><Check className="h-4 w-4" />끝냄</span>}</span>
      <span className="lesson-card-body">
        <strong>{lesson.title}</strong>
        <span className="lesson-card-result">{lesson.result}</span>
        <span className="lesson-card-meta">{lesson.level}, {lesson.minutes}분쯤, {done > 0 && !finished ? `${total}단계 중 ${done}단계 함` : `${total}단계`}</span>
        {done > 0 && !finished && <span className="mini-progress" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>}
      </span>
    </Link>
  );
}
