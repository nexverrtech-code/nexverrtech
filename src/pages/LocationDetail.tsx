import { useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';
import { MarkList } from '@/components/ui/List';
import { NxLink } from '@/components/ui/NxLink';
import { TagLinks } from '@/components/ui/TagLinks';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { FaqSection } from '@/components/sections/FaqSection';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { PageHero } from '@/components/sections/PageHero';
import { RelatedLinks } from '@/components/sections/RelatedLinks';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { industryMap } from '@/data/industries';
import { locationMap, locations } from '@/data/locations';
import { projects } from '@/data/projects';
import { serviceMap } from '@/data/services';
import { useInquiry } from '@/context/inquiry';
import { useSeo } from '@/hooks/useSeo';
import { track } from '@/lib/analytics';
import { locationSeo, notFoundSeo } from '@/lib/routeSeo';

export default function LocationDetail() {
  const { slug = '' } = useParams();
  const location = locationMap[slug];
  const { openInquiry } = useInquiry();
  const seo = location ? locationSeo(location) : null;
  useSeo(seo ?? { ...notFoundSeo, path: `/locations/${slug}` });

  if (!location || !seo) return <NotFoundContent />;

  return (
    <>
      <PageHero title={location.headline} description={location.intro} breadcrumbs={seo.breadcrumbs}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => {
              track('start_project_click', { source: `location-${slug}` });
              openInquiry();
            }}
          >
            Discuss your project
            <FoldArrow />
          </Button>
          <ButtonLink to="/projects" size="lg" variant="secondary">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section className="pb-[var(--nx-section)]" aria-labelledby="sectors-heading">
        <Container>
          <h2 id="sectors-heading" className="text-section">
            {location.slug === 'india' ? 'What we build remotely' : `Built for how ${location.name} works`}
          </h2>
          <ul className="mt-6 sm:mt-10 grid gap-x-12 gap-y-6 sm:gap-y-9 sm:grid-cols-2">
            {location.sectors.map((item) => {
              const industry = item.industry ? industryMap[item.industry] : undefined;
              return (
                <Reveal as="li" key={item.title} className="border-t-2 border-violet/30 pt-5">
                  <h3 className="text-[1.25rem]">{item.title}</h3>
                  <p className="mt-2 max-w-prose text-ink-muted">{item.text}</p>
                  {industry ? (
                    <p className="mt-3">
                      <NxLink to={`/solutions/${industry.slug}`} className="nx-link">
                        {industry.name} software
                      </NxLink>
                    </p>
                  ) : null}
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="nx-tone-mint nx-section" aria-labelledby="working-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="working-heading" className="text-section">
              {location.presence === 'office' ? 'Working with us in person' : `How we work with ${location.name}`}
            </h2>
            <MarkList items={location.working} className="mt-7 text-lead" />
          </Reveal>
          {location.places ? (
            <Reveal delay={0.08}>
              <h2 className="text-sub">{location.placesTitle}</h2>
              {location.places.some((place) => place.note) ? (
                <dl className="mt-5 border-t border-[var(--nx-border-strong)]">
                  {location.places.map((place) => (
                    <div key={place.name} className="grid gap-x-6 border-b border-hairline py-3 sm:grid-cols-[11rem_1fr]">
                      <dt className="font-semibold">{place.name}</dt>
                      <dd className="text-ink-muted">{place.note}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className="mt-5 columns-2 gap-x-8 sm:columns-3">
                  {location.places.map((place) => (
                    <li key={place.name} className="py-1 text-ink-muted">
                      {place.name}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ) : null}
        </Container>
      </section>

      {location.presence === 'office' ? (
        <RelatedLinks
          id="local-work"
          title={`Work for ${location.name} businesses`}
          description="Live websites from the company and our founder’s portfolio. Each case page says which."
          className="pb-0 pt-[var(--nx-section)]"
          links={projects
            .filter((project) => project.location.includes(location.name))
            .map((project) => ({ label: project.client, to: `/projects/${project.slug}`, description: project.summary }))}
        />
      ) : null}

      <FaqSection faqs={location.faqs} title={`Questions from ${location.name}`} />

      <section className="pb-[var(--nx-section)]" aria-label="Related pages">
        <Container className="grid gap-6 sm:gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-[1.1875rem]">Services to start with</h2>
            <TagLinks links={location.services.map((key) => serviceMap[key]).filter(Boolean).map((item) => ({ label: item.title, to: `/services/${item.slug}` }))} />
          </div>
          <div>
            <h2 className="mb-4 text-[1.1875rem]">Other areas</h2>
            <TagLinks links={locations.filter((item) => item.slug !== slug).map((item) => ({ label: item.name, to: `/locations/${item.slug}` }))} />
          </div>
        </Container>
      </section>

      <StartYourProject source={`location-${slug}`} />
    </>
  );
}
