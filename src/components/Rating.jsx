import { Star } from 'lucide-react';

export default function Rating({ value = 3, label = '수업 활용도' }) {
  return (
    <div className="flex items-center gap-2 text-xs font-bold text-muted">
      <span>{label}</span>
      <span className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-3.5 w-3.5 ${index < value ? 'fill-lime text-lime' : 'text-white/20'}`}
          />
        ))}
      </span>
    </div>
  );
}
