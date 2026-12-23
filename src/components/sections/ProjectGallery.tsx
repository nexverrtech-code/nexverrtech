import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FoldArrow } from '@/components/brand/FoldMark';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { projectMap, projects, relationshipLabel } from '@/data/projects';
import { track } from '@/lib/analytics';

const REEL = ['studioz-d', 'dr-marudhamani-dental-clinic', 'flintora', 'zam-zam-pure-water-system', 'kongu-nila-matrimony', 'xavion-fitness-studio'].map(
  (slug) => projectMap[slug],
);

/** A reel of full-width frames. Native scrolling, so it works by touch, wheel, keys or buttons. */
export default function ProjectGallery() {
  const reel = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = reel.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(Array.from(node.children).indexOf(entry.target));
        }
      },
      { root: node, threshold: 0.6 },
    );
    Array.from(node.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  const go = useCallback((next: number) => {
    const child = reel.current?.children[next] as HTMLElement | undefined;
    if (!child || !reel.current) return;
    reel.current.scrollTo({ left: child.offsetLeft - reel.current.offsetLeft - parseFloat(getComputedStyle(reel.current).paddingLeft), behavior: 'smooth' });
  }, []);

  const control =
    'nx-fold-sm grid h-12 w-12 place-items-center border border-[var(--nx-border-strong)] bg-white text-ink transition-colors hover:border-violet hover:text-violet-deep disabled:opacity-40';

  return (
    <>
      <Container>
        <SectionHeading id="gallery-heading" split title="Work with a character of its own">
          <p>
            No two of these share a template. Open one to see how it is built, or visit the live
            website.
          </p>
        </SectionHeading>
      </Container>

      <ul
        ref={reel}
        tabIndex={0}
        aria-label="Project gallery"
        className="nx-scroll-x relative mt-7 sm:mt-12 flex snap-x snap-mandatory gap-3 sm:gap-5 px-5 [scroll-padding-inline:1.25rem] sm:px-8 sm:[scroll-padding-inline:2rem] xl:px-[calc((100vw-80rem)/2+2rem)] xl:[scroll-padding-inline:calc((100vw-80rem)/2+2rem)]"
      >
        {REEL.map((project) => (
          <li key={project.slug} className="w-[88vw] shrink-0 snap-start sm:w-[80vw] lg:w-[68rem]">
            <article
              className="nx-fold grid h-full content-start gap-5 sm:gap-8 lg:content-stretch p-5 sm:p-10 lg:grid-cols-[1fr_1.75fr] lg:gap-12 lg:p-14"
              style={{ background: project.brand.ground, color: project.brand.ink, boxShadow: 'inset 0 0 0 1px var(--nx-border)' }}
            >
              <div className="flex flex-col justify-between gap-3 sm:gap-8 max-lg:order-2">
                <div>
                  <p className="text-base opacity-85">{project.industry}</p>
                  <h3 className="mt-3 text-[clamp(1.375rem,0.95rem+1.8vw,2.5rem)] leading-[1.12]">{project.headline}</h3>
                  <p className="mt-2 text-base opacity-90 sm:mt-4">{project.summary}</p>
                </div>
                <div>
                  <p className="font-display font-semibold">{project.client}</p>
                  <p className="text-[0.9375rem] opacity-85">{relationshipLabel[project.relationship]}</p>
                  <div className="mt-3 flex flex-wrap gap-x-6 font-display font-semibold">
                    <NxLink to={`/projects/${project.slug}`} className="group inline-flex min-h-11 items-center gap-2 underline decoration-1 underline-offset-[0.35em]">
                      View case<span className="sr-only"> of {project.client}</span>
                      <FoldArrow />
                    </NxLink>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('portfolio_click', { project: project.slug, source: 'gallery' })}
                      className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-[0.35em]"
                    >
                      Visit website<span className="sr-only"> of {project.client}, opens in a new tab</span>
                    </a>
                  </div>
                </div>
              </div>
              <ProjectStage project={project} sizes="(min-width: 1024px) 640px, 80vw" className="self-center" />
            </article>
          </li>
        ))}
      </ul>

      <Container className="mt-5 sm:mt-8 flex items-center justify-between gap-6">
        <NxLink to="/projects" className="nx-link">
          See all {projects.length} projects
        </NxLink>
        <div className="flex items-center gap-3">
          <p className="nx-num mr-2 text-base text-ink-muted" aria-live="polite">
            {index + 1} / {REEL.length}
          </p>
          <button type="button" className={control} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" className={control} onClick={() => go(index + 1)} disabled={index === REEL.length - 1} aria-label="Next project">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </>
  );
}
