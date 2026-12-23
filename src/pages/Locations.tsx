import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { locations } from '@/data/locations';
import { useSeo } from '@/hooks/useSeo';
import { locationsSeo } from '@/lib/routeSeo';

const seo = locationsSeo(locations.map((item) => ({ name: item.name, path: `/locations/${item.slug}` })));

export default function Locations() {
  useSeo(seo);
  const [home, ...others] = locations;

  return (
    <>
      <PageHero
        title="One office in Erode. Clients wherever they are."
        description="We do not list branches we do not have. These pages explain how we work with businesses in each area, and what we know about the trade there."
        breadcrumbs={seo.breadcrumbs}
      />
      <section className="pb-[var(--nx-section)]" aria-label="Areas">
        <Container className="grid gap-6 sm:gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <NxLink
            to={`/locations/${home.slug}`}
            className="nx-fold group flex min-h-[24rem] flex-col justify-between bg-[linear-gradient(150deg,var(--nx-mint),var(--nx-powder))] p-8 sm:p-12"
          >
            <span className="font-medium text-[#1F6E55]">Our office</span>
            <span>
              <span className="flex items-center gap-4 font-display text-title font-bold">
                {home.name}
                <FoldArrow className="h-7 w-7 text-violet" />
              </span>
              <span className="mt-3 block max-w-prose text-lead text-ink-muted">{home.summary}</span>
            </span>
          </NxLink>
          <div>
            <h2 className="text-sub">Served from Erode</h2>
            <ul className="mt-5 border-t border-[var(--nx-border-strong)]">
              {others.map((item) => (
                <Reveal as="li" key={item.slug} className="border-b border-hairline">
                  <NxLink to={`/locations/${item.slug}`} className="group flex items-center justify-between gap-5 py-4 transition-colors hover:text-violet-deep">
                    <span>
                      <span className="block font-display text-[1.1875rem] font-semibold">{item.name}</span>
                      <span className="block text-base text-ink-muted">{item.summary}</span>
                    </span>
                    <FoldArrow className="text-violet" />
                  </NxLink>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <StartYourProject source="locations" />
    </>
  );
}
