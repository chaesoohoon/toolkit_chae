import { ArrowLeft, Check, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import PageMeta from '../components/PageMeta.jsx';
import StatusActions from '../components/StatusActions.jsx';
import { webProjects } from '../data/vibeGuide.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = webProjects.find((item) => item.id === id);
  if (!project) return <NotFoundPage />;
  return (
    <div className="page-shell narrow-shell">
      <PageMeta title={project.title} description={project.desc} />
      <Link to="/projects" className="back-link"><ArrowLeft className="h-4 w-4" />웹 만들기 과제 목록</Link>
      <header className="page-head"><div><h1>{project.title}</h1><p>{project.desc}</p></div></header>
      <dl className="lesson-facts"><div><dt>난이도와 시간</dt><dd>{project.level}, {project.minutes}분쯤</dd></div><div><dt>준비물</dt><dd>{project.tools.join(', ')}</dd></div></dl>
      {project.link && <a className="btn-outline mt-6" href={project.link} target="_blank" rel="noreferrer">완성된 예시 해 보기 <ExternalLink className="h-4 w-4" /></a>}
      <section className="project-steps"><h2>만드는 순서</h2><ol>{project.actions.map((action) => <li key={action}>{action}</li>)}</ol></section>
      <section className="step-prompt mt-8"><p>AI에게 이렇게 부탁해요</p><pre>{project.prompt}</pre><CopyButton text={project.prompt} /></section>
      <section className="lesson-end mt-8"><h2>다 만들었으면 이것을 확인해요</h2><ul><li><Check className="h-5 w-5" aria-hidden="true" />{project.check}</li></ul><StatusActions contentKey={`웹 과제:${project.id}`} compact /></section>
    </div>
  );
}
