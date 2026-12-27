import InfoCard from './InfoCard.jsx';

const labels = { video: '영상 팁', ai: 'AI 팁', graphic: '그래픽 팁' };

export default function TipCard({ tip }) {
  return <InfoCard to={`/tips/${tip.id}`} icon={tip.icon} title={tip.title} sub={tip.program} summary={tip.hasGuide ? tip.concept : tip.summary} flag={tip.featured ? '추천' : ''} meta={[tip.difficulty, tip.estimatedTime && `${tip.estimatedTime}쯤`, tip.category !== tip.program && tip.category]} contentKey={`${labels[tip.type] || '그래픽 팁'}:${tip.id}`} />;
}
