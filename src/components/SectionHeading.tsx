import { cn } from '@/utils/cn';
import { Reveal } from '@/components/Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  return (
    <Reveal
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'eyebrow',
            isDark && 'border-white/15 bg-white/10 text-teal-200',
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'mt-5 font-sans text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]',
          isDark ? 'text-white' : 'text-brand-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-teal-50/80' : 'text-brand-muted',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}