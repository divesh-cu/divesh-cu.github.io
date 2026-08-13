import { cn } from '@/utils/cn';

interface LogoProps {
  tone?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export function Logo({ tone = 'dark', compact = false, className }: LogoProps) {
  const isLight = tone === 'light';
  return (
    <a
      href="#home"
      className={cn(
        'inline-flex items-center gap-3 rounded-lg',
        className,
      )}
      aria-label="Purvanchal Teleradiology Services — back to top"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green to-brand-teal shadow-card">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 12h3.2l1.8-5 2.6 8 2.4-6 1.4 3H21"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-teal"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-display text-[15px] font-extrabold tracking-tight sm:text-base',
              isLight ? 'text-white' : 'text-brand-navy',
            )}
          >
            Purvanchal Teleradiology
          </span>
          <span
            className={cn(
              'text-[11px] font-medium tracking-wide',
              isLight ? 'text-teal-200' : 'text-brand-muted',
            )}
          >
            Services Pvt. Ltd.
          </span>
        </span>
      )}
    </a>
  );
}