import type { ReactNode } from 'react';
import { Reveal } from '@/components/effects/Reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Places the supporting text beside the heading on wide screens. */
  split?: boolean;
}

export function SectionHeading({ id, title, children, className, split }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        split ? 'grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16' : 'max-w-3xl',
        className,
      )}
    >
      <h2 id={id} className="text-section">
        {title}
      </h2>
      {children ? (
        <div className={cn('max-w-prose text-lead text-ink-muted', !split && 'mt-5')}>{children}</div>
      ) : null}
    </Reveal>
  );
}
