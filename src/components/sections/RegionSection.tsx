import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { FoldArrow } from '@/components/brand/FoldMark';

const DISTRICT = ['Erode', 'Perundurai', 'Bhavani', 'Gobichettipalayam', 'Sathyamangalam', 'Chennimalai', 'Modakurichi', 'Kodumudi', 'Anthiyur', 'Nambiyur'];
const NEARBY = [
  ['Coimbatore', 'coimbatore'],
  ['Tiruppur', 'tiruppur'],
  ['Salem', 'salem'],
  ['Namakkal', 'namakkal'],
  ['Karur', 'karur'],
  ['Tamil Nadu', 'tamil-nadu'],
  ['Across India', 'india'],
] as const;

/** Where we are and who we can serve, stated plainly. */
export function RegionSection() {
  return (
    <section className="nx-tone-mint nx-section" aria-labelledby="region-heading">
      <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <Reveal>
          <h2 id="region-heading" className="text-section">
            Based in Erode. Close enough to visit, set up to work anywhere.
          </h2>
          <p className="mt-6 max-w-prose text-lead text-ink-muted">
            Our one office is in Erode, and we meet clients in person across the district:{' '}
            {DISTRICT.slice(1, -1).join(', ')} and {DISTRICT[DISTRICT.length - 1]}. Elsewhere we work
            by call and shared screen, and travel when a project needs it.
          </p>
          <p className="mt-6">
            <NxLink to="/locations/erode" className="nx-link">
              Software and websites in Erode district
            </NxLink>
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="text-[1.1875rem]">Beyond the district</h3>
          <ul className="mt-3 border-[var(--nx-border-strong)] max-sm:flex max-sm:flex-wrap max-sm:gap-2 sm:border-t">
            {NEARBY.map(([name, slug]) => (
              <li key={slug} className="border-hairline sm:border-b">
                <NxLink
                  to={`/locations/${slug}`}
                  className="group flex min-h-[3.25rem] items-center justify-between font-display text-[1.0625rem] max-sm:nx-fold-sm max-sm:min-h-11 max-sm:bg-white/80 max-sm:px-4 max-sm:text-[0.9375rem] font-semibold transition-colors hover:text-violet-deep"
                >
                  {name}
                  <FoldArrow className="text-violet max-sm:hidden" />
                </NxLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
