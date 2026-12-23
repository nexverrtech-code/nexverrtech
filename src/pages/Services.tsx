import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { NxLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import ServiceNavigator from '@/components/sections/ServiceNavigator';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { getServicesByGroup, services } from '@/data/services';
import { solutionGroups } from '@/data/solutions';
import { useSeo } from '@/hooks/useSeo';
import { servicesSeo } from '@/lib/routeSeo';

const seo = servicesSeo(services.map((item) => ({ name: item.title, path: `/services/${item.slug}` })));

export default function Services() {
  useSeo(seo);

  return (
    <>
      <PageHero
        title="Software, websites and everything between them"
        description="Twenty services, from a first website to a full ERP. Start with what you want to achieve, or go straight to the service you know you need."
        breadcrumbs={seo.breadcrumbs}
      />

      <section className="pb-[var(--nx-section)]" aria-labelledby="goals-heading">
        <Container className="pb-8">
          <h2 id="goals-heading" className="text-sub">
            Start with a goal
          </h2>
        </Container>
        <ServiceNavigator showAll={false} heading={false} />
      </section>

      <section className="nx-tone-lavender nx-section" aria-labelledby="catalogue-heading">
        <Container>
          <h2 id="catalogue-heading" className="text-section">
            The full catalogue
          </h2>
          <div className="mt-7 sm:mt-12 flex flex-col gap-8 sm:gap-14">
            {solutionGroups.map((group) => (
              <Reveal key={group.id} className="grid gap-6 border-t border-[var(--nx-border-strong)] pt-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
                <div id={group.id}>
                  <Icon name={group.icon} className="h-7 w-7 text-violet" />
                  <h3 className="mt-2 text-sub sm:mt-4">{group.title}</h3>
                  <p className="mt-2 text-ink-muted">{group.summary}</p>
                </div>
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {getServicesByGroup(group.id).map((service) => (
                    <li key={service.slug}>
                      <NxLink to={`/services/${service.slug}`} className="group flex h-full items-start justify-between gap-4 border-b border-hairline py-2.5 transition sm:py-4-colors hover:text-violet-deep">
                        <span>
                          <span className="block font-display text-[1.0625rem] font-semibold sm:text-[1.125rem]">{service.title}</span>
                          <span className="mt-0.5 block text-base text-ink-muted max-sm:hidden">{service.summary}</span>
                        </span>
                        <FoldArrow className="mt-2 text-violet" />
                      </NxLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-[var(--nx-section)]">
        <StartYourProject
          title="Not sure which one fits?"
          description="Describe the problem and we will suggest a starting place, even if it is a ready-made product."
          source="services"
        />
      </div>
    </>
  );
}
