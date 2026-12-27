import { Link } from 'react-router-dom';
import MakerArt from '../components/make/MakerArt.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { makers } from '../data/labs.js';

export function MakerCard({ maker }) { return <Link to={maker.to || `/make/${maker.id}`} className="maker-card"><MakerArt id={maker.id} /><span><strong>{maker.title}</strong><span>{maker.summary}</span><small>{maker.out}</small></span></Link>; }
export const allMakers = [...makers, { id: 'prompt', to: '/prompt-maker', title: '프롬프트 만들기', out: '붙여넣을 글', summary: '빈칸을 채우면 AI에게 보낼 글이 돼요.' }];

export default function MakePage() {
  return (
    <div className="page-shell">
      <PageMeta title="바로 쓰는 도구" description="사진 크기 맞추기, 카드뉴스, 자막 파일, 색 뽑기, 인쇄 크기 계산. 가입 없이 바로 쓰고 파일로 받아요." />
      <PageHead title="바로 쓰는 도구">가입도 설치도 없어요. 고른 사진과 소리는 이 브라우저 안에서만 다루고 어디에도 올리지 않아요.</PageHead>
      <div className="maker-grid">{allMakers.map((maker) => <MakerCard key={maker.id} maker={maker} />)}</div>
    </div>
  );
}
