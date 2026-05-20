import { Link, useParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { graphicTips } from '../data/graphicTips.js';
import { recipes } from '../data/recipes.js';
import { resources } from '../data/resources.js';
import { videoTips } from '../data/videoTips.js';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return (
      <div className="page-shell">
        <EmptyState />
      </div>
    );
  }

  const tips = [...graphicTips, ...videoTips].filter((tip) => recipe.relatedTips?.includes(tip.id));
  const relatedResources = resources.filter((resource) => recipe.relatedResources?.includes(resource.id));

  return (
    <DetailLayout
      backTo="/recipes"
      eyebrow="작업 레시피 상세"
      title={`${recipe.icon} ${recipe.title}`}
      description={recipe.summary}
      meta={[recipe.result, recipe.difficulty, recipe.estimatedTime, ...recipe.tools]}
    >
      <DetailSection title="작업 전 준비물">
        <DetailList items={recipe.materials} />
      </DetailSection>
      <DetailSection title="추천 사이트">
        <DetailList items={recipe.recommendedSites} />
      </DetailSection>
      <DetailSection title="전체 작업 흐름">
        <DetailList items={recipe.steps} ordered />
      </DetailSection>
      <DetailSection title="중간에 막히는 포인트">
        <DetailList items={recipe.blockers} />
      </DetailSection>
      <DetailSection title="해결법">
        <DetailList items={recipe.solutions} />
      </DetailSection>
      <DetailSection title="복붙 프롬프트">
        <pre className="max-h-64 overflow-auto rounded-lg border border-cyan/15 bg-base p-4 text-xs leading-6 text-slate-200">
          <code>{recipe.prompt}</code>
        </pre>
        <CopyButton text={recipe.prompt} className="mt-4" />
      </DetailSection>
      <DetailSection title="마무리 체크리스트">
        <DetailList items={recipe.checklist} />
      </DetailSection>
      <DetailSection title="채수훈식 꿀팁">
        <p>{recipe.hotTip}</p>
      </DetailSection>
      {tips.length > 0 && (
        <DetailSection title="관련 꿀팁">
          <div className="grid gap-3 md:grid-cols-2">
            {tips.map((tip) => (
              <Link key={tip.id} to={`/tips/${tip.id}`} className="rounded-lg border border-white/10 bg-base/60 p-4 hover:border-cyan/40">
                <p className="font-black text-slate-50">{tip.title}</p>
                <p className="mt-2 text-muted">{tip.summary}</p>
              </Link>
            ))}
          </div>
        </DetailSection>
      )}
      {relatedResources.length > 0 && (
        <DetailSection title="관련 자료">
          <div className="grid gap-3 md:grid-cols-3">
            {relatedResources.map((resource) => (
              <div key={resource.id} className="rounded-lg border border-white/10 bg-base/60 p-4">
                <p className="font-black text-slate-50">{resource.title}</p>
                <p className="mt-2 text-muted">{resource.useCase || resource.preview}</p>
              </div>
            ))}
          </div>
        </DetailSection>
      )}
    </DetailLayout>
  );
}
