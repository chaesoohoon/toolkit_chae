import { ExternalLink } from 'lucide-react';
import InfoCard from './InfoCard.jsx';

export default function ToolCard({ tool }) {
  return (
    <InfoCard to={`/tools/${tool.id}`} icon={tool.icon} title={tool.name} sub={tool.category} summary={tool.summary} flag={tool.recommended ? '추천' : ''} meta={[tool.pricing, tool.difficulty, `${tool.reviewedAt} 확인`]} contentKey={`도구:${tool.id}`}>
      {tool.now && <p className="info-tip"><b>꿀팁</b> {tool.now.tips[0][0]}</p>}
      {tool.url && <a href={tool.url} target="_blank" rel="noreferrer" className="info-link" aria-label={`${tool.name} 공식 사이트 새 창 열기`}>공식 사이트 <ExternalLink className="h-4 w-4" /></a>}
    </InfoCard>
  );
}
