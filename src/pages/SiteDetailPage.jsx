import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { recipes } from '../data/recipes.js';
import { sites } from '../data/sites.js';

export default function SiteDetailPage() {
  const { id } = useParams();
  const site = sites.find((item) => item.id === id);

  if (!site) {
    return (
      <div className="page-shell">
        <EmptyState />
      </div>
    );
  }

  const relatedRecipes = recipes.filter((recipe) => site.relatedRecipes?.includes(recipe.id));

  return (
    <DetailLayout
      backTo="/sites"
      eyebrow="사이트 활용법"
      title={site.name}
      description={site.summary}
      meta={[...site.categories, site.pricing]}
    >
      <DetailSection title="사이트 바로가기">
        <a className="btn-primary" href={site.url} target="_blank" rel="noreferrer">
          {site.url} <ExternalLink className="h-4 w-4" />
        </a>
      </DetailSection>
      <DetailSection title="추천 사용 상황">
        <DetailList items={site.bestFor} />
      </DetailSection>
      <DetailSection title="수업 활용 예시">
        <p>{site.classUse}</p>
      </DetailSection>
      <DetailSection title="상업적 사용 주의사항">
        <p>{site.caution}</p>
      </DetailSection>
      <DetailSection title="채수훈식 꿀팁">
        <p>{site.teacherTip}</p>
      </DetailSection>
      {relatedRecipes.length > 0 && (
        <DetailSection title="관련 작업 레시피">
          <div className="grid gap-3 md:grid-cols-2">
            {relatedRecipes.map((recipe) => (
              <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="rounded-lg border border-white/10 bg-base/60 p-4 hover:border-cyan/40">
                <p className="font-black text-slate-50">{recipe.title}</p>
                <p className="mt-2 text-muted">{recipe.summary}</p>
              </Link>
            ))}
          </div>
        </DetailSection>
      )}
    </DetailLayout>
  );
}
