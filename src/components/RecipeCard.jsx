import InfoCard from './InfoCard.jsx';

export default function RecipeCard({ recipe }) {
  return (
    <InfoCard to={`/recipes/${recipe.id}`} icon={recipe.icon} title={recipe.title} sub={recipe.result} summary={recipe.summary} flag={recipe.featured ? '추천' : ''} meta={[recipe.difficulty, recipe.estimatedTime && `${recipe.estimatedTime}쯤`, `${recipe.steps.length}단계`]} contentKey={`작업 레시피:${recipe.id}`}>
      <p className="info-tip"><b>쓰는 도구</b> {recipe.tools.join(', ')}</p>
    </InfoCard>
  );
}
