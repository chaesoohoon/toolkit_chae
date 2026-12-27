import { ExternalLink } from 'lucide-react';
import InfoCard from './InfoCard.jsx';

export default function SiteCard({ site }) {
  return (
    <InfoCard to={`/sites/${site.id}`} icon={site.name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 1)} title={site.name} sub={site.categories.slice(0, 2).join(', ')} summary={site.summary} flag={site.featured ? '추천' : ''} meta={[site.pricing]} contentKey={`사이트:${site.id}`}>
      <p className="info-tip"><b>조심할 점</b> {site.caution}</p>
      <a href={site.url} target="_blank" rel="noreferrer" className="info-link" aria-label={`${site.name} 새 창 열기`}>사이트 열기 <ExternalLink className="h-4 w-4" /></a>
    </InfoCard>
  );
}
