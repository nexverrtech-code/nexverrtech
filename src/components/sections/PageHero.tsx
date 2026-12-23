import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import type { Crumb } from '@/lib/seo';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  /** Buttons or meta, under the description. */
  children?: ReactNode;
  /** Illustration beside the text. */
  aside?: ReactNode;
  className?: string;
}

/** Opening of every inner page: aurora light, a trail, one heading. */
export function PageHero({ title, description, breadcrumbs, children, aside, className }: PageHeroProps) {
  return (
    <section className={cn('nx-aurora pb-9 pt-[calc(var(--nx-nav-height)+1.25rem)] sm:pb-20 sm:pt-[calc(var(--nx-nav-height)+2.5rem)] lg:pb-32 lg:pt-[calc(var(--nx-nav-height)+4rem)]', className)}>
      <Container>
        <Breadcrumbs items={breadcrumbs ?? []} className="mb-6 sm:mb-10" />
        <div className={cn(aside && 'grid items-center gap-7 sm:gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16')}>
          <div>
            <h1 className="max-w-4xl text-title">{title}</h1>
            {description ? (
              <div className="mt-3 max-w-prose text-lead sm:mt-6 text-ink-muted">{description}</div>
            ) : null}
            {children ? <div className="mt-6 sm:mt-9">{children}</div> : null}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
