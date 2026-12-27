import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import LabArt from '../components/lab/LabArt.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { labs } from '../data/labs.js';
import useStoredSet from '../hooks/useStoredSet.js';

export function LabCard({ lab, done }) {
  return <Link to={`/practice/${lab.id}`} className="lab-card"><LabArt id={lab.id} />{done && <span className="lesson-done"><Check className="h-3.5 w-3.5" />성공</span>}<span className="lab-card-body"><small>{lab.program}, {lab.minutes}분</small><strong>{lab.title}</strong><span>{lab.summary}</span></span></Link>;
}

export default function PracticePage() {
  const { has, items } = useStoredSet('labs-done');
  const count = labs.filter((lab) => items.has(lab.id)).length;
  return (
    <div className="page-shell">
      <PageMeta title="만져 보기" description="포토샵, 일러스트, 애프터이펙트의 원리를 설치 없이 브라우저에서 직접 만져 보며 익혀요." />
      <PageHead title="만져 보기">프로그램이 없어도 휴대폰에서도 돼요. 직접 끌고 누르면 맞게 했는지 바로 알려줘요.</PageHead>
      <div className="lab-progress"><span className="mini-progress" aria-hidden="true"><i style={{ width: `${(count / labs.length) * 100}%` }} /></span><p>{labs.length}개 중 <b>{count}개</b> 성공했어요. 기록은 이 기기에만 남아요.</p></div>
      <div className="lab-grid">{labs.map((lab) => <LabCard key={lab.id} lab={lab} done={has(lab.id)} />)}
        <Link to="/keys" className="lab-card"><LabArt id="keys" /><span className="lab-card-body"><small>모든 프로그램, 3분</small><strong>단축키 눌러 외우기</strong><span>진짜 키보드를 눌러 맞히는 열 문제예요. 틀린 것은 다시 나와요.</span></span></Link>
      </div>
    </div>
  );
}
