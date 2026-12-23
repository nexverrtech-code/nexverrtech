import { useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { NxLink } from '@/components/ui/NxLink';
import { DesktopScreen } from '@/components/ui/Picture';
import { TagLinks } from '@/components/ui/TagLinks';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { DesignEvolution } from '@/components/projects/DesignEvolution';
import ProjectAnatomy from '@/components/projects/ProjectAnatomy';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { industryMap } from '@/data/industries';
import { getProjectBySlug, projects, relationshipLabel } from '@/data/projects';
import { projectStories, STORIES_REVIEWED } from '@/data/projectStories';
import { serviceMap } from '@/data/services';
import { useSeo } from '@/hooks/useSeo';
import { track } from '@/lib/analytics';
import { notFoundSeo, projectSeo } from '@/lib/routeSeo';
import { formatDate } from '@/lib/utils';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);
  const seo = project ? projectSeo(project) : null;
  useSeo(seo ?? { ...notFoundSeo, path: `/projects/${slug}` });

  if (!project || !seo) return <NotFoundContent />;

  const story = projectStories[slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const caseStudy = [
    ['The challenge', story.challenge],
    ['The solution', story.solution],
    ['The experience', story.experience],
  ].filter((entry): entry is [string, string[]] => Array.isArray(entry[1]));
  const visit = (source: string) => () => track('portfolio_click', { project: slug, source });

  return (
    <>
      <section className="pt-[calc(var(--nx-nav-height)+1.75rem)]">
        <Container>
          <Breadcrumbs items={seo.breadcrumbs} className="mb-6" />
          <div
            className="nx-fold grid items-center gap-6 sm:gap-10 p-5 sm:p-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14 lg:p-14"
            style={{ background: project.brand.ground, color: project.brand.ink, boxShadow: 'inset 0 0 0 1px var(--nx-border)' }}
          >
            <div>
              <h1 className="text-[clamp(2.125rem,1.4rem+2.8vw,3.5rem)] font-extrabold leading-[1.06]">{project.client}</h1>
              <p className="mt-5 text-lead opacity-90">{project.headline}.</p>
              <ButtonLink
                to={project.liveUrl}
                external
                size="lg"
                className="mt-5 sm:mt-8 border border-current bg-transparent text-current hover:bg-white/15"
                onClick={visit('case')}
              >
                Visit live website
                <span className="sr-only"> (opens in a new tab)</span>
                <FoldArrow />
              </ButtonLink>
            </div>
            <ProjectStage project={project} shared priority sizes="(min-width: 1280px) 660px, (min-width: 1024px) 54vw, 88vw" />
          </div>
        </Container>
      </section>

      <section className="nx-section" aria-labelledby="about-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="about-heading" className="text-sub">
              About the project
            </h2>
            <p className="mt-5 text-[clamp(1.25rem,1.05rem+0.9vw,1.6875rem)] leading-[1.5] text-ink">{story.about}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="border-t border-[var(--nx-border-strong)]">
              {[
                ['Industry', project.industry],
                ['Location', project.location],
                ['Type', project.projectType],
                ['Credit', relationshipLabel[project.relationship]],
              ].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hairline py-3.5">
                  <dt className="text-ink-muted">{term}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.9375rem] text-ink-muted">
              {project.relationship === 'founder'
                ? 'From the portfolio of Mohammed Riyaz, founder of NEXVERR TECHNOLOGIES. '
                : ''}
              Reviewed on the live website on {formatDate(STORIES_REVIEWED)}.
            </p>
          </Reveal>
        </Container>
      </section>

      {caseStudy.length > 0 ? (
        <section className="nx-tone-powder nx-section" aria-label="Case study">
          <Container className="flex flex-col gap-8 sm:gap-14">
            {caseStudy.map(([heading, paragraphs]) => (
              <Reveal key={heading} className="grid gap-5 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
                <h2 className="text-section">{heading}</h2>
                <div className="nx-prose max-w-prose text-lead text-ink-muted">
                  {paragraphs.map((text) => (
                    <p key={text.slice(0, 40)}>{text}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </Container>
        </section>
      ) : null}

      <section className={caseStudy.length > 0 ? 'nx-section' : 'pb-[var(--nx-section)]'} aria-labelledby="decisions-heading">
        <Container>
          <h2 id="decisions-heading" className="text-section">
            Decisions that shaped it
          </h2>
          <ol className="mt-6 sm:mt-10 grid gap-6 sm:gap-10 md:grid-cols-3 md:gap-8">
            {story.decisions.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.08} className={['', 'md:mt-10', 'md:mt-20'][index]}>
                <div className="border-t-2 border-violet pt-5">
                  <h3 className="text-sub">{item.title}</h3>
                  <p className="mt-3 text-ink-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pb-[var(--nx-section)]" aria-labelledby="evolution-heading">
        <Container>
          <h2 id="evolution-heading" className="mb-8 text-section">
            From structure to finished screen
          </h2>
          <DesignEvolution project={project} />
        </Container>
      </section>

      <section className="nx-tone-lavender nx-section" aria-labelledby="anatomy-heading">
        <Container>
          <h2 id="anatomy-heading" className="mb-6 sm:mb-10 text-section">
            Four layers, taken apart
          </h2>
          <ProjectAnatomy project={project} story={story} />
        </Container>
      </section>

      {project.secondaryUrl ? (
        <section className="nx-section" aria-labelledby="second-heading">
          <Container className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div>
              <h2 id="second-heading" className="text-sub">
                {project.secondaryUrl.label}
              </h2>
              <p className="mt-3 text-ink-muted">A second website for the same client, with its own address and design.</p>
              <a href={project.secondaryUrl.url} target="_blank" rel="noopener noreferrer" onClick={visit('case-second')} className="nx-link mt-4 inline-flex min-h-11 items-center">
                Visit the portfolio website<span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
            <div className="nx-fold overflow-hidden ring-1 ring-black/10">
              <DesktopScreen slug="dr-marudhamani-portfolio" client={project.secondaryUrl.label} sizes="(min-width: 1024px) 740px, 90vw" />
            </div>
          </Container>
        </section>
      ) : null}

      <section className={project.secondaryUrl ? 'pb-[var(--nx-section)]' : 'nx-section'} aria-label="Related pages">
        <Container className="grid gap-6 sm:gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-[1.1875rem]">Services involved</h2>
            <TagLinks links={project.relatedServices.map((key) => serviceMap[key]).filter(Boolean).map((item) => ({ label: item.title, to: `/services/${item.slug}` }))} />
          </div>
          <div>
            <h2 className="mb-4 text-[1.1875rem]">Related industries</h2>
            <TagLinks links={project.relatedIndustries.map((key) => industryMap[key]).filter(Boolean).map((item) => ({ label: item.name, to: `/solutions/${item.slug}` }))} />
          </div>
        </Container>
        <Container className="mt-8 sm:mt-14">
          <NxLink
            to={`/projects/${next.slug}`}
            className="nx-fold group flex flex-wrap items-end justify-between gap-6 p-5 sm:p-10"
            style={{ background: next.brand.ground, color: next.brand.ink, boxShadow: 'inset 0 0 0 1px var(--nx-border)' }}
          >
            <span>
              <span className="block opacity-85">Next project</span>
              <span className="mt-1 block font-display text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] font-bold leading-tight tracking-tight">{next.client}</span>
            </span>
            <FoldArrow className="mb-2 h-7 w-7" />
          </NxLink>
        </Container>
      </section>

      <StartYourProject source={`project-${slug}`} />
    </>
  );
}
