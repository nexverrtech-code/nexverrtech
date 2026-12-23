import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { FounderStory } from '@/components/sections/FounderStory';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { philosophy, vision } from '@/data/company';
import { foundingTeam, getInitials } from '@/data/team';
import { useSeo } from '@/hooks/useSeo';
import { siteConfig } from '@/lib/config';
import { aboutSeo } from '@/lib/routeSeo';

const seo = aboutSeo();
const TILES = ['var(--nx-powder)', 'var(--nx-mint)', 'var(--nx-blush)'];

export default function About() {
  useSeo(seo);

  return (
    <>
      <PageHero
        title="We learn the business before we write the software"
        description={`${siteConfig.name} is a software company in Erode, Tamil Nadu. We build websites, custom software and business systems around the way people already work, then make that way easier.`}
        breadcrumbs={seo.breadcrumbs}
      />

      <FounderStory full />

      <section className="nx-tone-lavender nx-section" aria-labelledby="believe-heading">
        <Container>
          <h2 id="believe-heading" className="text-section">
            What we hold ourselves to
          </h2>
          <ul className="mt-7 sm:mt-12 grid gap-6 sm:gap-10 md:grid-cols-3 md:gap-8">
            {philosophy.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.08} className={['', 'md:mt-10', 'md:mt-20'][index]}>
                <div className="border-t-2 border-violet pt-5">
                  <h3 className="text-sub">{item.title}</h3>
                  <p className="mt-3 text-ink-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="nx-section" aria-labelledby="team-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-20">
          <Reveal>
            <h2 id="team-heading" className="text-section">
              Co-founders
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink-muted">
              Development, design and client work sit at the same table, so nothing is lost between them.
            </p>
          </Reveal>
          <ul>
            {foundingTeam.map((member, index) => (
              <Reveal as="li" key={member.name} className="flex items-center gap-6 border-t border-[var(--nx-border-strong)] py-6">
                {member.image ? (
                  <img src={member.image} alt="" width={80} height={80} loading="lazy" className="nx-fold-sm h-20 w-20 object-cover" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="nx-fold-sm grid h-20 w-20 shrink-0 place-items-center font-display text-[1.5rem] font-bold text-violet-deep"
                    style={{ background: TILES[index % TILES.length] }}
                  >
                    {getInitials(member.name)}
                  </span>
                )}
                <span>
                  <span className="block font-display text-[1.3125rem] font-semibold">{member.name}</span>
                  <span className="block text-ink-muted">{member.role}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="nx-tone-powder nx-section" aria-labelledby="vision-heading">
        <Container>
          <Reveal className="max-w-4xl">
            <h2 id="vision-heading" className="text-sub">
              {vision.title}
            </h2>
            <p className="mt-5 font-display text-[clamp(1.5rem,1.1rem+1.9vw,2.5rem)] font-semibold leading-[1.28] tracking-tight">{vision.text}</p>
            <p className="mt-7">
              <NxLink to="/updates" className="nx-link">
                See what has happened so far
              </NxLink>
            </p>
          </Reveal>
        </Container>
      </section>

      <ProcessSteps />
      <StartYourProject source="about" />
    </>
  );
}
