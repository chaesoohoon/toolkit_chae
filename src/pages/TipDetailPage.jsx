import { useParams } from 'react-router-dom';
import DetailLayout, { DetailList, DetailSection } from '../components/DetailLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { aiTips } from '../data/aiTips.js';
import { graphicTips } from '../data/graphicTips.js';
import { resources } from '../data/resources.js';
import { videoTips } from '../data/videoTips.js';

export default function TipDetailPage() {
  const { id } = useParams();
  const tip = [...aiTips, ...graphicTips, ...videoTips].find((item) => item.id === id);

  if (!tip) {
    return (
      <div className="page-shell">
        <EmptyState />
      </div>
    );
  }

  const backTo = tip.type === 'video' ? '/video' : tip.type === 'ai' ? '/ai' : '/graphic';
  const relatedResources = resources.filter((resource) =>
    JSON.stringify(resource).toLowerCase().includes(tip.program.toLowerCase()) ||
    tip.tags.some((tag) => JSON.stringify(resource).toLowerCase().includes(tag.toLowerCase())),
  ).slice(0, 3);

  return (
    <DetailLayout
      backTo={backTo}
      eyebrow="꿀팁 상세"
      title={`${tip.icon} ${tip.title}`}
      description={tip.summary}
      meta={[tip.program, tip.difficulty, tip.estimatedTime, tip.category]}
    >
      <DetailSection title="필요한 준비물">
        <DetailList items={tip.toolsNeeded || tip.required} />
      </DetailSection>
      {tip.whenToUse && (
        <DetailSection title="언제 쓰는지">
          <p>{tip.whenToUse}</p>
        </DetailSection>
      )}
      <DetailSection title="핵심 개념">
        <p>{tip.concept}</p>
      </DetailSection>
      <DetailSection title="단계별 작업 순서">
        <DetailList items={tip.steps} ordered />
      </DetailSection>
      <DetailSection title="자주 하는 실수">
        <DetailList items={tip.studentMistakes || tip.mistakes} />
      </DetailSection>
      <DetailSection title="해결 방법">
        <DetailList items={tip.solutions} />
      </DetailSection>
      <DetailSection title="채수훈식 꿀팁">
        <p>{tip.hotTip}</p>
      </DetailSection>
      <DetailSection title="관련 자료">
        {relatedResources.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-3">
            {relatedResources.map((resource) => (
              <div key={resource.id} className="rounded-lg border border-white/10 bg-base/60 p-4">
                <p className="font-black text-slate-50">{resource.title}</p>
                <p className="mt-2 text-muted">{resource.useCase || resource.preview}</p>
              </div>
            ))}
          </div>
        ) : (
          <DetailList items={tip.resources} />
        )}
      </DetailSection>
    </DetailLayout>
  );
}
