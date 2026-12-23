import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { FoldMark } from '@/components/brand/FoldMark';
import { founder } from '@/data/company';
import { getInitials } from '@/data/team';

/** `full` adds education, skills and profile links for the About page. */
export function FounderStory({ full = false }: { full?: boolean }) {
  return (
    <section className="nx-section" aria-labelledby="founder-heading">
      <Container className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <Reveal className={full || founder.image ? undefined : 'max-sm:hidden'}>
          <div className="nx-fold relative grid aspect-[5/2] place-items-center sm:aspect-[5/4] overflow-hidden bg-[linear-gradient(160deg,var(--nx-lavender),var(--nx-blush)_60%,var(--nx-powder))]">
            {founder.image ? (
              <img src={founder.image} alt={`${founder.name}, ${founder.role}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            ) : (
              <>
                <FoldMark className="absolute -bottom-10 -right-8 w-4/5 text-white/70" />
                <span aria-hidden="true" className="relative font-display text-[clamp(3.25rem,10vw,7.5rem)] font-extrabold tracking-tight text-violet">
                  {getInitials(founder.name)}
                </span>
              </>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="founder-heading" className="text-section">
            Started in Erode, for the businesses around us
          </h2>
          <div className="nx-prose mt-6 max-w-prose text-lead text-ink-muted">
            {founder.story.slice(0, full ? undefined : 1).map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 font-display font-semibold">{founder.name}</p>
          <p className="text-ink-muted">{founder.role}</p>
          {full ? (
            <>
              <p className="mt-1 text-ink-muted">{founder.education}</p>
              <p className="mt-1 text-ink-muted">Works with {founder.skills.join(', ')}</p>
              <ul className="mt-4 flex flex-wrap gap-x-6">
                {founder.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer me" className="nx-link inline-flex min-h-11 items-center">
                      {link.label}
                      <span className="sr-only"> of {founder.name}, opens in a new tab</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6">
              <NxLink to="/about" className="nx-link">
                Read our story
              </NxLink>
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
