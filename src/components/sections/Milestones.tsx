import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { milestones } from '@/data/company';
import { cn } from '@/lib/utils';

/** Dated, verifiable events only. Newest first. */
export function MilestoneList({ headingLevel: Heading = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  return (
    <ol className="relative border-l-2 border-violet/25">
      {milestones.map((item) => (
        <Reveal as="li" key={`${item.date}-${item.title}`} className="relative pb-7 pl-6 last:pb-0 sm:pb-12 sm:pl-12">
          <span aria-hidden="true" className="nx-fold-sm absolute -left-[0.5625rem] top-1.5 h-4 w-4 bg-violet" />
          <p className="text-ink-muted">
            <time dateTime={item.date} className="nx-num font-semibold text-violet-deep">
              {item.label}
            </time>
          </p>
          <Heading className="mt-1 text-sub">{item.title}</Heading>
          <p className={cn('mt-1 max-w-prose text-ink-muted sm:mt-2', Heading === 'h3' && 'max-sm:hidden')}>{item.text}</p>
          {item.link ? (
            <p className="mt-1.5 sm:mt-3">
              <NxLink to={item.link.to} className="nx-link">
                {item.link.label}
              </NxLink>
            </p>
          ) : null}
        </Reveal>
      ))}
    </ol>
  );
}
