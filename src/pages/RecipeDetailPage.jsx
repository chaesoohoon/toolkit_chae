import { Link, useParams } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import CopyButton from '../components/CopyButton.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { tools } from '../data/tools.js';
import { graphicTips } from '../data/graphicTips.js';
import { videoTips } from '../data/videoTips.js';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) return <div className="page-shell"><EmptyState /></div>;

  const tips = [...graphicTips, ...videoTips].filter((tip) => recipe.relatedTips?.includes(tip.id));
  const relatedPrompts = prompts.filter((prompt) => recipe.relatedPrompts?.includes(prompt.id));
  const relatedTools = tools.filter((tool) => recipe.tools.some((name) => name.includes(tool.name) || tool.name.includes(name))).slice(0, 6);

  return (
    <DetailLayout
      backTo="/recipes"
      eyebrow="작업 레시피"
      title={recipe.title}
      description={recipe.summary}
      meta={[recipe.result, recipe.difficulty, recipe.estimatedTime, recipe.category]}
      contentKey={'작업 레시피:' + recipe.id}
      reviewedAt={recipe.reviewedAt || recipe.updatedAt}
    >
      <DetailSection title="언제 사용하는가"><p>{recipe.summary}</p></DetailSection>
      <DetailSection title="준비물 또는 필요한 도구"><DetailList items={recipe.materials} /></DetailSection>
      <DetailSection title="사용 프로그램"><DetailList items={recipe.tools} /></DetailSection>
      <DetailSection title="전체 작업 흐름"><DetailList items={recipe.steps} ordered /></DetailSection>
      <DetailSection title="자주 막히는 부분"><DetailList items={recipe.blockers} /></DetailSection>
      <DetailSection title="해결 방법"><DetailList items={recipe.solutions} /></DetailSection>
      <DetailSection title="복붙 프롬프트">
        <pre className="max-h-72 overflow-auto rounded-lg border border-white/10 bg-base p-4 text-xs leading-6 text-slate-200"><code>{recipe.prompt}</code></pre>
        <CopyButton text={recipe.prompt} className="mt-4" />
      </DetailSection>
      <DetailSection title="마무리 체크리스트"><DetailList items={recipe.checklist} /></DetailSection>
      <DetailSection title="강사 팁"><p>{recipe.hotTip}</p></DetailSection>
      {relatedPrompts.length > 0 && (
        <DetailSection title="관련 프롬프트">
          <div className="detail-link-list">{relatedPrompts.map((prompt) => <Link key={prompt.id} to={'/prompts?search=' + encodeURIComponent(prompt.title)}><strong>{prompt.title}</strong><span>{prompt.description}</span></Link>)}</div>
        </DetailSection>
      )}
      {relatedTools.length > 0 && (
        <DetailSection title="관련 도구">
          <div className="detail-link-list">{relatedTools.map((tool) => <Link key={tool.id} to={'/tools/' + tool.id}><strong>{tool.name}</strong><span>{tool.summary}</span></Link>)}</div>
        </DetailSection>
      )}
      {tips.length > 0 && (
        <DetailSection title="관련 팁">
          <div className="detail-link-list">{tips.map((tip) => <Link key={tip.id} to={'/tips/' + tip.id}><strong>{tip.title}</strong><span>{tip.summary}</span></Link>)}</div>
        </DetailSection>
      )}
      <DetailSection title="최근 검토 및 기능 변경 안내"><p>최근 검토 {recipe.reviewedAt || recipe.updatedAt}. {recipe.changeNotice || '외부 도구의 기능은 변경될 수 있으므로 작업 전 공식 안내를 확인하세요.'}</p></DetailSection>
      <ContactCTA compact title={recipe.title + ' 교육 또는 프로젝트가 필요하신가요?'} />
    </DetailLayout>
  );
}
