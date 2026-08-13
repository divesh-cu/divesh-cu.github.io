import { cn } from '@/utils/cn';
import { Icon } from '@/components/Icon';

interface HighlightCardProps {
  title: string;
  description: string;
  icon: string;
  tone?: 'light' | 'dark';
}

export function HighlightCard({
  title,
  description,
  icon,
  tone = 'light',
}: HighlightCardProps) {
  const dark = tone === 'dark';
  return (
    <div
      className={cn(
        'card-hover flex h-full flex-col rounded-2xl border p-5',
        dark
          ? 'border-white/10 bg-white/[0.06] hover:border-brand-teal/40 hover:bg-white/[0.1]'
          : 'border-brand-100 bg-white hover:border-brand-200',
      )}
    >
      <span
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-xl',
          dark
            ? 'bg-brand-teal/15 text-brand-teal'
            : 'bg-brand-50 text-brand-green',
        )}
      >
        <Icon name={icon} className="text-xl" />
      </span>
      <h3
        className={cn(
          'mt-4 font-display text-[15px] font-bold leading-snug',
          dark ? 'text-white' : 'text-brand-navy',
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          'mt-2 text-[13px] leading-relaxed',
          dark ? 'text-teal-50/70' : 'text-brand-muted',
        )}
      >
        {description}
      </p>
    </div>
  );
}