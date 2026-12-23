import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import BlueprintDiagram from '@/components/sections/BlueprintDiagram';
import { PageHero } from '@/components/sections/PageHero';
import { RelatedLinks } from '@/components/sections/RelatedLinks';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { Reveal } from '@/components/effects/Reveal';
import { architecture, blueprints } from '@/data/blueprints';
import { useSeo } from '@/hooks/useSeo';
import { technologySeo } from '@/lib/routeSeo';
import { cn } from '@/lib/utils';

const seo = technologySeo();

const PRINCIPLES = [
  { title: 'Common tools, chosen on purpose', text: 'We prefer widely used languages and databases, so another developer can pick up your system without starting again.' },
  { title: 'Rules live in one place', text: 'Prices, limits and permissions are enforced on the server. A screen can suggest, but it cannot decide.' },
  { title: 'Access by role', text: 'People see what their work needs. Sensitive actions are recorded with a name and a time.' },
  { title: 'A way out', text: 'Your data can be exported in a standard format. Leaving should be possible, even if nobody wants to.' },
];

export default function Technology() {
  useSeo(seo);
  const [id, setId] = useState(blueprints[0].id);
  const blueprint = blueprints.find((item) => item.id === id) ?? blueprints[0];

  return (
    <>
      <PageHero
        title="What holds good software up"
        description="You should never have to think about this page once your system is running. Until then, here is how the pieces fit together, in plain words."
        breadcrumbs={seo.breadcrumbs}
      />

      <section className="pb-[var(--nx-section)]" aria-labelledby="layers-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="layers-heading" className="text-section">
              Five layers
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink-muted">{architecture.summary} Open a layer to see its job.</p>
          </Reveal>
          <BlueprintDiagram blueprint={architecture} />
        </Container>
      </section>

      <section className="nx-tone-lavender nx-section" aria-labelledby="blueprints-heading">
        <Container>
          <SectionHeading id="blueprints-heading" split title="Three product blueprints">
            <p>Reference patterns that show how such systems are typically built. They are not diagrams of a particular client’s installation.</p>
          </SectionHeading>
          <div className="mt-6 sm:mt-10">
            <Tabs
              label="Choose a blueprint"
              items={blueprints.map((item) => ({ id: item.id, label: item.name }))}
              value={id}
              onChange={setId}
              className="flex flex-wrap gap-2"
              tabClassName={(selected) =>
                cn(
                  'nx-fold-sm border px-5 py-2.5 text-base font-medium transition-colors',
                  selected ? 'border-violet bg-violet text-white' : 'border-hairline bg-white/75 hover:border-violet',
                )
              }
              panelClassName="mt-5 sm:mt-8 grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-14"
            >
              <p className="font-display text-[1.375rem] font-semibold leading-snug tracking-tight">{blueprint.summary}</p>
              <BlueprintDiagram key={blueprint.id} blueprint={blueprint} />
            </Tabs>
          </div>
        </Container>
      </section>

      <section className="nx-section" aria-labelledby="principles-heading">
        <Container>
          <h2 id="principles-heading" className="text-section">
            How we choose
          </h2>
          <dl className="mt-6 sm:mt-10 grid gap-x-12 gap-y-6 sm:gap-y-9 sm:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <Reveal key={item.title} className="border-t-2 border-violet/30 pt-5">
                <dt className="font-display text-[1.1875rem] font-semibold">{item.title}</dt>
                <dd className="mt-2 max-w-prose text-ink-muted">{item.text}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <RelatedLinks
        title="Services behind the diagrams"
        className="pt-0"
        links={[
          { label: 'Custom Software Development', to: '/services/custom-software-development', description: 'Software for a workflow no ready-made tool fits' },
          { label: 'API and Third-Party Integrations', to: '/services/api-third-party-integrations', description: 'Payments, messaging and accounting, connected' },
          { label: 'Cloud Deployment and Hosting', to: '/services/cloud-deployment-hosting', description: 'Environments, backups and monitoring' },
        ]}
      />
      <StartYourProject source="technology" />
    </>
  );
}
