import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA.jsx';
import CopyButton from '../components/CopyButton.jsx';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { prompts } from '../data/prompts.js';
import { recipes } from '../data/recipes.js';
import { tools } from '../data/tools.js';
import { aiChanges, checkedAt } from '../data/aiNow.js';
import { Official } from './AiNowPage.jsx';

const list = (value) => (Array.isArray(value) ? value : value ? [value] : []);

// 이 도구를 쓰는 사람이 알아야 할 변경 소식
const changeIds = {
  chatgpt: ['custom-gpt', 'chatgpt-images', 'sora-end'], gemini: ['gem-skill', 'nano-banana-3'], notebooklm: ['gemini-notebook'], flow: ['nano-banana-3'],
  canva: ['canva-cora'], 'adobe-firefly': ['photoshop-ai', 'adobe-assistant'], 'premiere-pro': ['adobe-assistant'], vrew: ['vrew-agent'], suno: ['suno-download'],
};

export default function ToolDetailPage() {
  const { id } = useParams();
  const tool = tools.find((item) => item.id === id);

  if (!tool) return <div className="page-shell"><EmptyState /></div>;

  const relatedPrompts = prompts.filter((prompt) => tool.relatedPrompts?.includes(prompt.id));
  const relatedRecipes = recipes.filter((recipe) => tool.relatedRecipes?.includes(recipe.id));
  const relatedTools = tools.filter((item) => item.id !== tool.id && item.category === tool.category).slice(0, 4);
  const changes = aiChanges.filter((item) => (changeIds[tool.id] || []).includes(item.id));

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
      {tool.now && (
        <DetailSection title="지금 알아 둘 꿀팁">
          <ul className="tool-now">{tool.now.tips.map(([title, body, url]) => <li key={title}><b>{title}</b><p>{body}</p><Official url={url} /></li>)}</ul>
          {tool.now.care && <p className="tool-care"><b>조심할 점</b> {tool.now.care}</p>}
          <p className="text-faint">공식 안내를 {checkedAt}에 읽고 정리했어요.</p>
        </DetailSection>
      )}
      {changes.length > 0 && (
        <DetailSection title="최근에 달라진 것">
          <ul className="tool-now">{changes.map((item) => <li key={item.id}><b>{item.title}</b><p>{item.body} {item.todo}</p><Official url={item.url}>{item.source}</Official></li>)}</ul>
        </DetailSection>
      )}
      <DetailSection title="언제 쓰나요">
        <DetailList items={list(tool.whenToUse).length ? list(tool.whenToUse) : [tool.useCase]} />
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
      <DetailSection title="자주 하는 실수">
        <DetailList items={tool.studentMistakes || tool.cautions} />
      </DetailSection>
      <DetailSection title="강사 팁">
        <p>{tool.teacherTip}</p>
      </DetailSection>
      {relatedPrompts.length > 0 && (
        <DetailSection title="관련 프롬프트">
          <div className="divide-y divide-ink/10">
            {relatedPrompts.map((prompt) => (
              <article key={prompt.id} className="py-5 first:pt-0 last:pb-0">
                <h3 className="font-bold text-ink">{prompt.title}</h3>
                <p className="mt-2 text-muted">{prompt.description}</p>
                <pre className="mt-4 max-h-48 overflow-auto rounded-lg border border-ink/10 bg-canvas p-4 text-xs leading-6 text-ink"><code>{prompt.prompt}</code></pre>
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
      <DetailSection title="공식 사이트와 확인한 날">
        <p>최근 검토 {tool.reviewedAt}. {tool.changeNotice}</p>
        {tool.url && <a className="btn-primary mt-5" href={tool.url} target="_blank" rel="noreferrer" aria-label={tool.name + ' 공식 사이트 새 창 열기'}>공식 사이트 열기 <ExternalLink className="h-4 w-4" /></a>}
      </DetailSection>
      <ContactCTA compact title={tool.name + ' 활용 교육이 필요하신가요?'} />
    </DetailLayout>
  );
}
