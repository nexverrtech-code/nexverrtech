import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { PageHero } from '@/components/sections/PageHero';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { projects, relationshipLabel } from '@/data/projects';
import { track } from '@/lib/analytics';
import { useSeo } from '@/hooks/useSeo';
import { projectsSeo } from '@/lib/routeSeo';

const seo = projectsSeo(projects.map((item) => ({ name: item.client, path: `/projects/${item.slug}` })));

export default function Projects() {
  useSeo(seo);

  return (
    <>
      <PageHero
        title="Ten brands, ten different characters"
        description="Every preview here is the real website, captured as it looks today. Open a case to see how it is built, or visit the live site and judge for yourself."
        breadcrumbs={seo.breadcrumbs}
      >
        <p className="max-w-prose text-ink-muted">
          Projects marked “{relationshipLabel.nexverr}” were carried out by the company. Those
          marked “{relationshipLabel.founder}” come from the portfolio of our founder, Mohammed
          Riyaz.
        </p>
      </PageHero>

      <section className="pb-[var(--nx-section)]" aria-label="Project gallery">
        <Container className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <h2 className="sr-only">Project previews</h2>
          {projects.map((project, index) => {
            const wide = index % 3 === 0;
            return (
              <Reveal key={project.slug} className={wide ? 'md:col-span-2' : undefined}>
                <ProjectCard project={project} wide={wide} priority={index === 0} />
              </Reveal>
            );
          })}
        </Container>
      </section>

      <section className="nx-tone-lavender nx-section max-sm:hidden" aria-labelledby="directory-heading">
        <Container>
          <h2 id="directory-heading" className="text-section">
            Complete directory
          </h2>
          <ul className="mt-6 sm:mt-10 border-t border-[var(--nx-border-strong)]">
            {projects.map((project) => (
              <li
                key={project.slug}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-[var(--nx-border-strong)] py-1.5 sm:gap-x-8 sm:py-5 md:grid-cols-[1.3fr_1.2fr_1fr_auto] md:items-center"
              >
                <NxLink to={`/projects/${project.slug}`} className="font-display text-[1.0625rem] font-semibold transition sm:text-[1.1875rem]-colors hover:text-violet-deep">
                  {project.client}
                </NxLink>
                <span className="text-ink-muted max-md:hidden">{project.industry}</span>
                <span className="text-ink-muted max-md:hidden">{project.location}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('portfolio_click', { project: project.slug, source: 'directory' })}
                  className="nx-link inline-flex min-h-11 items-center"
                >
                  Visit website
                  <span className="sr-only"> of {project.client}, opens in a new tab</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="sm:pt-[var(--nx-section)]">
        <StartYourProject title="Yours should not look like any of these" source="projects" />
      </div>
    </>
  );
}
