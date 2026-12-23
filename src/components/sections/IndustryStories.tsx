import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { IndustryMotif } from '@/components/industries/IndustryMotif';
import { industryIdentity, industryOrder } from '@/components/industries/identity';
import { industryStories } from '@/data/industryStories';
import { cn } from '@/lib/utils';

/**
 * A list of links with a companion panel. Pointing at or focusing a name shows
 * that industry's everyday problem and what software would do about it.
 */
export default function IndustryStories() {
  const [active, setActive] = useState(industryOrder[0]);
  const story = industryStories[active];
  const identity = industryIdentity[active];

  return (
    <Container>
      <SectionHeading id="industries-heading" split title="Every trade has its own Monday morning">
        <p>The problems differ, and so should the software. Choose the one that sounds like yours.</p>
      </SectionHeading>

      <div className="mt-7 sm:mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div
          className="nx-fold hidden flex-col justify-between p-10 transition-colors duration-500 lg:flex lg:min-h-[34rem]"
          style={{ background: identity.ground }}
          aria-live="off"
        >
          <IndustryMotif key={active} slug={active} className="nx-unfold h-56 w-auto self-end" />
          <div>
            <p className="font-display text-[1.75rem] font-semibold leading-snug tracking-tight">{story.moment}</p>
            <p className="mt-4 max-w-prose text-ink-muted">{story.answer}</p>
          </div>
        </div>

        <ul className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 sm:columns-2 sm:gap-x-8">
          {industryOrder.map((slug) => (
            <li key={slug} className="break-inside-avoid border-b border-hairline">
              <NxLink
                to={`/solutions/${slug}`}
                onMouseEnter={() => setActive(slug)}
                onFocusCapture={() => setActive(slug)}
                className={cn(
                  'flex min-h-[3.25rem] items-center gap-2.5 py-1.5 font-display text-[0.875rem] sm:min-h-[3.75rem] sm:gap-4 sm:py-2 sm:text-[1.0625rem] font-semibold leading-snug transition-colors duration-300 hover:text-violet-deep',
                  slug === active && 'lg:text-violet-deep',
                )}
              >
                <span
                  className="nx-fold-sm grid h-9 w-10 shrink-0 sm:h-11 sm:w-12 place-items-center"
                  style={{ background: industryIdentity[slug].ground }}
                >
                  <IndustryMotif slug={slug} className="h-6 w-auto sm:h-7 [stroke-width:9]" />
                </span>
                {industryStories[slug].name}
              </NxLink>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
