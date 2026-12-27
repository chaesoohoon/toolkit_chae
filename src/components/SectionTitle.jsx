export default function SectionTitle({ as: Tag = 'h2', title, description }) {
  return (
    <div className={Tag === 'h1' ? 'page-head' : 'section-head'}>
      <div>
        <Tag>{title}</Tag>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
