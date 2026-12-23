import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { NxLink } from '@/components/ui/NxLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import { FoldArrow } from '@/components/brand/FoldMark';
import { serviceGoals } from '@/data/company';
import { serviceMap, services } from '@/data/services';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Services arranged by what a visitor wants to achieve, plus the full list. */
export default function ServiceNavigator({ showAll = true, heading = true }: { showAll?: boolean; heading?: boolean }) {
  const [goalId, setGoalId] = useState(serviceGoals[0].id);
  const goal = serviceGoals.find((item) => item.id === goalId) ?? serviceGoals[0];

  return (
    <Container>
      {heading ? (
        <SectionHeading id="services-heading" split title="What are you trying to do?">
          <p>Pick a goal to see the services that usually help. You do not need to know their names.</p>
        </SectionHeading>
      ) : null}

      <div className={cn('grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-10', heading && 'mt-7 sm:mt-12')}>
        <Tabs
          label="Choose a goal"
          items={serviceGoals.map((item) => ({
            id: item.id,
            label: (
              <>
                <Icon name={item.icon} className="h-5 w-5 shrink-0 max-sm:hidden" />
                {item.label}
              </>
            ),
          }))}
          value={goalId}
          onChange={(id) => {
            setGoalId(id);
            track('goal_select', { goal: id });
          }}
          className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-3"
          tabClassName={(selected) =>
            cn(
              'nx-fold-sm flex items-center gap-4 border px-3.5 py-2.5 text-left font-display text-[0.9375rem] sm:py-3.5 sm:text-base font-semibold leading-snug transition-colors duration-300 sm:px-6 lg:py-6 lg:text-[1.1875rem]',
              selected
                ? 'border-violet bg-violet text-white'
                : 'border-hairline bg-white/70 text-ink hover:border-violet',
            )
          }
          panelClassName="nx-card p-5 sm:p-9"
        >
          <div key={goal.id} className="nx-unfold">
            <h3 className="text-sub">{goal.title}</h3>
            <p className="mt-2 text-ink-muted">{goal.text}</p>
            <ul className="mt-4 sm:mt-6">
              {goal.services.map((slug) => (
                <li key={slug} className="border-t border-hairline">
                  <NxLink
                    to={`/services/${slug}`}
                    className="group flex items-center justify-between gap-5 py-2.5 transition sm:py-4-colors hover:text-violet-deep"
                  >
                    <span>
                      <span className="block font-display text-[1.0625rem] font-semibold">{serviceMap[slug].title}</span>
                      <span className="block text-base text-ink-muted max-sm:hidden">{serviceMap[slug].summary}</span>
                    </span>
                    <FoldArrow className="text-violet" />
                  </NxLink>
                </li>
              ))}
            </ul>
          </div>
        </Tabs>
      </div>

      {showAll ? (
        <p className="mt-5 sm:hidden">
          <NxLink to="/services" className="nx-link">
            See all twenty services
          </NxLink>
        </p>
      ) : null}
      {showAll ? (
        <div className="mt-14 border-t max-sm:hidden border-[var(--nx-border-strong)] pt-8">
          <h3 className="text-[1.1875rem]">All twenty services</h3>
          <ul className="mt-5 gap-x-10 sm:columns-2 lg:columns-4">
            {services.map((service) => (
              <li key={service.slug} className="break-inside-avoid">
                <NxLink to={`/services/${service.slug}`} className="block py-2 text-base text-ink-muted transition-colors hover:text-violet-deep">
                  {service.title}
                </NxLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Container>
  );
}
