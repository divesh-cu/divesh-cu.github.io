import { cn } from '@/utils/cn';

export function Icon({ name, className }: { name: string; className?: string }) {
  return <i aria-hidden="true" className={cn('bi', name, className)} />;
}