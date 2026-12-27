import { Link } from 'react-router-dom';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { webProjects } from '../data/vibeGuide.js';

const tones = ['tone-lime', 'tone-violet', 'tone-sky', 'tone-coral', 'tone-sand', 'tone-green'];

export function ProjectCard({ project, tone }) {
  return (
    <Link to={`/projects/${project.id}`} className={`project-card ${tone}`}>
      <strong>{project.title}</strong><span>{project.desc}</span><small>{project.category}, {project.level}, {project.minutes}분쯤</small>
    </Link>
  );
}

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <PageMeta title="웹 만들기 과제" description="AI로 직접 만들어 보는 작은 웹 프로젝트 여섯 가지" />
      <PageHead title="웹 만들기 과제">코드를 몰라도 AI에게 부탁해서 만들 수 있는 작은 과제예요. 부탁하는 글과 확인할 것까지 들어 있어요.</PageHead>
      <div className="project-grid">{webProjects.map((project, index) => <ProjectCard key={project.id} project={project} tone={tones[index % tones.length]} />)}</div>
      <section className="link-row">
        <Link to="/class/web-intro-site"><b>처음이라면 이 실습부터</b><span>내 소개 사이트를 만들고 공개하기까지 따라 해요.</span></Link>
        <Link to="/vibe-coding"><b>만드는 순서 전체 보기</b><span>아이디어부터 공개까지 네 단계로 봐요.</span></Link>
        <Link to="/recipes"><b>영상과 디자인 과제</b><span>카드뉴스, 숏폼, 상세페이지 작업 순서가 있어요.</span></Link>
      </section>
    </div>
  );
}
