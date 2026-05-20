import { Link, useParams } from 'react-router-dom';
import CopyButton from '../components/CopyButton.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { tools } from '../data/tools.js';

export default function ToolDetailPage() {
  const { id } = useParams();
  const tool = tools.find((item) => item.id === id);

  if (!tool) {
    return (
      <div className="page-shell">
        <EmptyState />
      </div>
    );
  }

  const relatedPrompts = prompts.filter((prompt) => tool.relatedPrompts?.includes(prompt.id));
  const relatedRecipes = recipes.filter((recipe) => tool.relatedRecipes?.includes(recipe.id));

  return (
    <DetailLayout
      backTo="/ai"
      eyebrow="AI툴 상세"
      title={`${tool.icon} ${tool.name}`}
      description={tool.summary}
      meta={[tool.category, tool.difficulty, tool.pricing, `수업 활용도 ${tool.classUse}`]}
    >
      <DetailSection title="추천 대상">
        <DetailList items={tool.audience} />
      </DetailSection>
      <DetailSection title="언제 쓰면 좋은지">
        <DetailList items={tool.whenToUse} />
      </DetailSection>
      <DetailSection title="대표 활용 예시">
        <DetailList items={tool.classExamples || tool.examples} />
      </DetailSection>
      <DetailSection title="핵심 기능">
        <DetailList items={tool.coreFeatures} />
      </DetailSection>
      <DetailSection title="채수훈식 꿀팁">
        <p>{tool.hotTip}</p>
      </DetailSection>
      <DetailSection title="자주 하는 실수">
        <DetailList items={tool.cautions || tool.mistakes} />
      </DetailSection>
      {tool.url && (
        <DetailSection title="사이트 바로가기">
          <a className="btn-primary" href={tool.url} target="_blank" rel="noreferrer">
            {tool.url}
          </a>
        </DetailSection>
      )}
      {relatedPrompts.length > 0 && (
        <DetailSection title="관련 프롬프트">
          <div className="grid gap-4 md:grid-cols-2">
            {relatedPrompts.map((prompt) => (
              <div key={prompt.id} className="rounded-lg border border-white/10 bg-base/60 p-4">
                <h3 className="font-black text-slate-50">{prompt.title}</h3>
                <p className="mt-2 text-muted">{prompt.description}</p>
                <pre className="mt-4 max-h-44 overflow-auto rounded-lg border border-cyan/15 bg-base p-3 text-xs leading-6 text-slate-200">
                  <code>{prompt.prompt}</code>
                </pre>
                <CopyButton text={prompt.prompt} className="mt-4" />
              </div>
            ))}
          </div>
        </DetailSection>
      )}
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
