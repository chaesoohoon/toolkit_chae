const variants = {
  cyan: 'border-cyan/30 bg-cyan/10 text-cyan',
  violet: 'border-violet/30 bg-violet/10 text-violet',
  lime: 'border-lime/30 bg-lime/10 text-lime',
  muted: 'border-white/10 bg-white/5 text-muted',
  success: 'border-success/30 bg-success/10 text-success',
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
