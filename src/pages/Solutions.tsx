import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { IndustryMotif } from '@/components/industries/IndustryMotif';
import { industryIdentity, industryOrder } from '@/components/industries/identity';
import { Reveal } from '@/components/effects/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { industries } from '@/data/industries';
import { industryStories } from '@/data/industryStories';
import { useSeo } from '@/hooks/useSeo';
import { solutionsSeo } from '@/lib/routeSeo';
import { cn } from '@/lib/utils';

const seo = solutionsSeo(industries.map((item) => ({ name: item.name, path: `/solutions/${item.slug}` })));

/** Every fifth pair of tiles trades widths, so the grid never settles into rows of clones. */
const span = (index: number) => ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'][index % 4];

export default function Solutions() {
  useSeo(seo);

  return (
    <>
      <PageHero
        title="Software shaped by the trade it serves"
        description="What gets counted, who approves it and where the day gets stuck differ in every industry. Find yours to see what usually goes wrong and what a system should do about it."
        breadcrumbs={seo.breadcrumbs}
      />
      <section className="pb-[var(--nx-section)]" aria-label="Industries">
        <Container>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
            {industryOrder.map((slug, index) => {
              const story = industryStories[slug];
              return (
                <Reveal as="li" key={slug} className={span(index)}>
                  <NxLink
                    to={`/solutions/${slug}`}
                    className="nx-fold group flex h-full min-h-[9.5rem] flex-col justify-between gap-3 sm:min-h-[19rem] sm:gap-8 p-4 sm:p-9"
                    style={{ background: industryIdentity[slug].ground }}
                  >
                    <IndustryMotif
                      slug={slug}
                      className={cn('h-12 w-auto sm:h-24 self-end transition-transform duration-700 ease-smooth group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-28')}
                    />
                    <span className="block">
                      <span className="flex items-center gap-3 font-display text-[1rem] sm:text-[1.5rem] font-bold leading-tight tracking-tight">
                        {story.name}
                        <FoldArrow className="max-sm:hidden" />
                      </span>
                      <span className="mt-2 block max-w-prose text-ink-muted max-sm:hidden">{story.moment}</span>
                    </span>
                  </NxLink>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>
      <StartYourProject
        title="Your trade is not listed?"
        description="Most of our work starts with an industry we have to learn. Show us how yours runs."
        source="solutions"
      />
    </>
  );
}
