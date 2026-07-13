import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { recipes } from '../data/recipes.js';
import { sites } from '../data/sites.js';

export default function SiteDetailPage() {
  const { id } = useParams();
  const site = sites.find((item) => item.id === id);

  if (!site) return <div className="page-shell"><EmptyState /></div>;

  const relatedRecipes = recipes.filter((recipe) => site.relatedRecipes?.includes(recipe.id));

  return (
    <DetailLayout
      backTo="/sites"
      eyebrow="사이트 활용법"
      title={site.name}
      description={site.summary}
      meta={[...site.categories, site.pricing]}
      contentKey={'사이트:' + site.id}
      allowComplete={false}
      reviewedAt={site.reviewedAt || site.updatedAt}
    >
      <DetailSection title="추천 사용 상황"><DetailList items={site.bestFor} /></DetailSection>
      <DetailSection title="수업 활용 예시"><p>{site.classUse}</p></DetailSection>
      <DetailSection title="상업적 사용 주의사항"><p>{site.caution}</p></DetailSection>
      <DetailSection title="강사 팁"><p>{site.teacherTip}</p></DetailSection>
      {relatedRecipes.length > 0 && (
        <DetailSection title="관련 작업 레시피">
          <div className="detail-link-list">
            {relatedRecipes.map((recipe) => <Link key={recipe.id} to={'/recipes/' + recipe.id}><strong>{recipe.title}</strong><span>{recipe.summary}</span></Link>)}
          </div>
        </DetailSection>
      )}
      <DetailSection title="최근 검토 및 변경 안내">
        <p>최근 검토 {site.reviewedAt || site.updatedAt}. 가격, 라이선스와 기능은 변경될 수 있으므로 다운로드 또는 사용 전 공식 사이트에서 확인하세요.</p>
        <a className="btn-primary mt-5" href={site.url} target="_blank" rel="noreferrer" aria-label={site.name + ' 새 창 열기'}>공식 사이트 열기 <ExternalLink className="h-4 w-4" /></a>
      </DetailSection>
      <ContactCTA compact title={site.name + ' 활용 교육이 필요하신가요?'} />
    </DetailLayout>
  );
}
