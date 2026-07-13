import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import CopyButton from '../components/CopyButton.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { tools } from '../data/tools.js';

const list = (value) => (Array.isArray(value) ? value : value ? [value] : []);

export default function ToolDetailPage() {
  const { id } = useParams();
  const tool = tools.find((item) => item.id === id);

  if (!tool) return <div className="page-shell"><EmptyState /></div>;

  const relatedPrompts = prompts.filter((prompt) => tool.relatedPrompts?.includes(prompt.id));
  const relatedRecipes = recipes.filter((recipe) => tool.relatedRecipes?.includes(recipe.id));
  const relatedTools = tools.filter((item) => item.id !== tool.id && item.category === tool.category).slice(0, 4);
  const solutions = [
    '입력 조건과 결과물 형식을 더 작게 나눠 다시 시도합니다.',
    '원본과 생성 결과를 나란히 비교해 잘못된 부분만 수정합니다.',
    '외부 기능과 요금은 공식 사이트의 최신 안내를 확인합니다.',
  ];

  return (
    <DetailLayout
      backTo="/tools"
      eyebrow="도구 상세"
      title={tool.name}
      description={tool.summary}
      meta={[tool.category, tool.difficulty, tool.pricing, '수업 활용도 ' + tool.classUse]}
      contentKey={'도구:' + tool.id}
      allowComplete={false}
      reviewedAt={tool.reviewedAt}
    >
      <DetailSection title="언제 사용하는가">
        <DetailList items={list(tool.whenToUse).length ? list(tool.whenToUse) : [tool.useCase]} />
      </DetailSection>
      <DetailSection title="준비물과 시작 조건">
        <DetailList items={[tool.name + ' 계정 또는 설치 환경', '작업 목적과 최종 결과물 형식', '원본 파일과 별도 저장 공간']} />
      </DetailSection>
      <DetailSection title="핵심 기능">
        <DetailList items={tool.coreFeatures} />
      </DetailSection>
      <DetailSection title="기본 사용 순서">
        <DetailList items={tool.usageSteps} ordered />
      </DetailSection>
      <DetailSection title="수업 활용 예시">
        <DetailList items={tool.classExamples} />
      </DetailSection>
      <DetailSection title="자주 막히는 부분과 학생 실수">
        <DetailList items={tool.studentMistakes || tool.cautions} />
      </DetailSection>
      <DetailSection title="해결 방법">
        <DetailList items={solutions} />
      </DetailSection>
      <DetailSection title="강사 팁">
        <p>{tool.teacherTip}</p>
      </DetailSection>
      {relatedPrompts.length > 0 && (
        <DetailSection title="관련 프롬프트">
          <div className="divide-y divide-white/10">
            {relatedPrompts.map((prompt) => (
              <article key={prompt.id} className="py-5 first:pt-0 last:pb-0">
                <h3 className="font-bold text-white">{prompt.title}</h3>
                <p className="mt-2 text-slate-400">{prompt.description}</p>
                <pre className="mt-4 max-h-48 overflow-auto rounded-lg border border-white/10 bg-base p-4 text-xs leading-6 text-slate-200"><code>{prompt.prompt}</code></pre>
                <CopyButton text={prompt.prompt} className="mt-4" />
              </article>
            ))}
          </div>
        </DetailSection>
      )}
      {relatedTools.length > 0 && (
        <DetailSection title="관련 도구">
          <div className="detail-link-list">
            {relatedTools.map((item) => <Link key={item.id} to={'/tools/' + item.id}><strong>{item.name}</strong><span>{item.summary}</span></Link>)}
          </div>
        </DetailSection>
      )}
      {relatedRecipes.length > 0 && (
        <DetailSection title="관련 작업 레시피">
          <div className="detail-link-list">
            {relatedRecipes.map((recipe) => <Link key={recipe.id} to={'/recipes/' + recipe.id}><strong>{recipe.title}</strong><span>{recipe.summary}</span></Link>)}
          </div>
        </DetailSection>
      )}
      <DetailSection title="최근 검토 및 기능 변경 안내">
        <p>최근 검토 {tool.reviewedAt}. {tool.changeNotice}</p>
        {tool.url && <a className="btn-primary mt-5" href={tool.url} target="_blank" rel="noreferrer" aria-label={tool.name + ' 공식 사이트 새 창 열기'}>공식 사이트 열기 <ExternalLink className="h-4 w-4" /></a>}
      </DetailSection>
      <ContactCTA compact title={tool.name + ' 활용 교육이 필요하신가요?'} />
    </DetailLayout>
  );
}
