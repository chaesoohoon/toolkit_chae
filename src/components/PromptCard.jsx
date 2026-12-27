import { Link } from 'react-router-dom';
import CopyButton from './CopyButton.jsx';
import StatusActions from './StatusActions.jsx';

export default function PromptCard({ prompt }) {
  return (
    <article className="prompt-card">
      <h3>{prompt.title}</h3>
      <p className="prompt-tool">{prompt.tool}{prompt.featured ? ', 추천' : ''}</p>
      <p className="prompt-desc">{prompt.description}</p>
      {prompt.inputFields?.length > 0 && <p className="info-tip"><b>미리 정할 것</b> {prompt.inputFields.join(', ')}</p>}
      <pre tabIndex={0} aria-label={`${prompt.title} 내용`}>{prompt.prompt}</pre>
      <div className="prompt-actions"><CopyButton text={prompt.prompt} /><StatusActions contentKey={`프롬프트:${prompt.id}`} compact allowComplete={false} /></div>
      <details>
        <summary>결과가 마음에 안 들 때</summary>
        <p>{prompt.repairPrompt}</p>
        <CopyButton text={`${prompt.prompt}\n\n추가 요청:\n${prompt.repairPrompt}`} className="btn-outline" label="고칠 말까지 붙여 복사" />
        {prompt.caution && <p><b>조심할 점</b> {prompt.caution}</p>}
        {prompt.whenToUse && <p><b>언제 쓰나요</b> {prompt.whenToUse}</p>}
        {prompt.relatedRecipes?.[0] && <Link to={`/recipes/${prompt.relatedRecipes[0]}`}>이 프롬프트를 쓰는 작업 순서 보기</Link>}
      </details>
    </article>
  );
}
