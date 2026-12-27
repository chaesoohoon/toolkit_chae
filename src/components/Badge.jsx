const variants = {
  cyan: 'border-accent/30 bg-lime/10 text-accent',
  violet: 'border-violet/30 bg-violet/10 text-violet',
  lime: 'border-accent/30 bg-lime/10 text-accent',
  muted: 'border-ink/10 bg-ink/5 text-muted',
  success: 'border-accent/30 bg-lime/10 text-accent',
  danger: 'border-danger/30 bg-danger/10 text-danger',
};

const difficultyColor = {
  초급: 'success',
  중급: 'lime',
  고급: 'danger',
};

export default function Badge({ children, variant = 'muted', className = '' }) {
  return (
    <span className={`badge ${variants[variant] || variants.muted} ${className}`}>
      {children}
    </span>
  );
}

export function DifficultyBadge({ level }) {
  return <Badge variant={difficultyColor[level] || 'muted'}>{level}</Badge>;
}

export function PricingBadge({ pricing }) {
  const variant = pricing?.includes('무료') ? 'success' : 'violet';
  return <Badge variant={variant}>{pricing}</Badge>;
}
