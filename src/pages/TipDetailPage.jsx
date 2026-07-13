import { Link, useParams } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { aiTips } from '../data/aiTips.js';
import { graphicTips } from '../data/graphicTips.js';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { resources } from '../data/resources.js';
import { tools } from '../data/tools.js';
import { videoTips } from '../data/videoTips.js';

export default function TipDetailPage() {
  const { id } = useParams();
  const tip = [...aiTips, ...graphicTips, ...videoTips].find((item) => item.id === id);

  if (!tip) return <div className="page-shell"><EmptyState /></div>;

  const typeLabel = tip.type === 'video' ? '영상 팁' : tip.type === 'ai' ? 'AI 팁' : '그래픽 팁';
  const backTo = tip.type === 'video' ? '/video' : tip.type === 'ai' ? '/ai' : '/graphic';
  const relatedResources = resources.filter((resource) =>
    JSON.stringify(resource).toLocaleLowerCase('ko-KR').includes(tip.program.toLocaleLowerCase('ko-KR')) ||
    tip.tags.some((tag) => JSON.stringify(resource).toLocaleLowerCase('ko-KR').includes(tag.toLocaleLowerCase('ko-KR'))),
  ).slice(0, 3);
  const relatedPrompts = prompts.filter((prompt) => tip.relatedPrompts?.includes(prompt.id)).slice(0, 4);
  const relatedRecipes = recipes.filter((recipe) => tip.relatedRecipes?.includes(recipe.id) || recipe.relatedTips?.includes(tip.id)).slice(0, 4);
  const relatedTools = tools.filter((tool) =>
    tip.program.includes(tool.name)
    || tool.name.includes(tip.program)
    || tip.toolsNeeded?.some((name) => name.includes(tool.name) || tool.name.includes(name)),
  ).slice(0, 4);

  return (
    <DetailLayout
      backTo={backTo}
      eyebrow={typeLabel}
      title={tip.title}
      description={tip.summary}
      meta={[tip.program, tip.difficulty, tip.estimatedTime, tip.category]}
      contentKey={typeLabel + ':' + tip.id}
      reviewedAt={tip.reviewedAt || tip.updatedAt}
    >
      <DetailSection title="완성 결과물과 예상 시간"><p>{tip.result || tip.summary}</p><p className="mt-3 text-slate-500">예상 소요 시간 {tip.estimatedTime}</p></DetailSection>
      <DetailSection title="언제 사용하는가"><p>{tip.whenToUse}</p></DetailSection>
      <DetailSection title="준비물 또는 필요한 도구"><DetailList items={tip.toolsNeeded || tip.required} /></DetailSection>
      <DetailSection title="핵심 개념"><p>{tip.concept}</p></DetailSection>
      <DetailSection title="단계별 사용법"><DetailList items={tip.steps} ordered /></DetailSection>
      <DetailSection title="자주 막히는 부분"><DetailList items={Array.isArray(tip.blockers) ? tip.blockers : [tip.blockers || tip.studentMistakes?.[0]]} /></DetailSection>
      <DetailSection title="해결 방법"><DetailList items={tip.solutions} /></DetailSection>
      <DetailSection title="학생들이 자주 하는 실수"><DetailList items={tip.studentMistakes || tip.mistakes} /></DetailSection>
      <DetailSection title="강사 팁"><p>{tip.teacherTip || tip.hotTip}</p></DetailSection>
      {tip.checklist?.length > 0 && <DetailSection title="최종 체크리스트"><DetailList items={tip.checklist} /></DetailSection>}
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
      {relatedRecipes.length > 0 && (
        <DetailSection title="관련 레시피">
          <div className="detail-link-list">{relatedRecipes.map((recipe) => <Link key={recipe.id} to={'/recipes/' + recipe.id}><strong>{recipe.title}</strong><span>{recipe.summary}</span></Link>)}</div>
        </DetailSection>
      )}
      <DetailSection title="관련 자료와 최근 검토">
        {relatedResources.length > 0 ? <DetailList items={relatedResources.map((resource) => resource.title)} /> : <DetailList items={tip.resources} />}
        <p className="mt-5 text-slate-500">최근 검토 {tip.reviewedAt || tip.updatedAt}. 프로그램 기능은 변경될 수 있으므로 실제 작업 전 공식 안내를 확인하세요.</p>
      </DetailSection>
      <ContactCTA compact title={tip.program + ' 수업과 실무 적용이 필요하신가요?'} />
    </DetailLayout>
  );
}
