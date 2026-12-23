import { NxLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { ProjectStage } from './ProjectStage';
import { relationshipLabel, type Project } from '@/data/projects';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  /** `wide` spans the full row with text beside the preview. */
  wide?: boolean;
  priority?: boolean;
}

export function ProjectCard({ project, wide = false, priority }: ProjectCardProps) {
  return (
    <article
      className={cn('nx-fold overflow-hidden', wide && 'lg:grid lg:grid-cols-[1.55fr_1fr] lg:items-stretch')}
      style={{ background: project.brand.ground, color: project.brand.ink, boxShadow: 'inset 0 0 0 1px var(--nx-border)' }}
    >
      <NxLink
        to={`/projects/${project.slug}`}
        className="block p-4 sm:p-8"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProjectStage
          project={project}
          priority={priority}
          sizes={wide ? '(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 90vw' : '(min-width: 1280px) 540px, (min-width: 768px) 45vw, 90vw'}
        />
      </NxLink>
      <div className="flex flex-col justify-end p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8">
        <p className="text-[0.9375rem] opacity-85">
          {project.industry}, {project.location}
        </p>
        <h3 className="mt-1 text-sub sm:mt-2">{project.client}</h3>
        <p className="mt-1.5 max-w-prose opacity-90 max-sm:hidden sm:mt-3">{project.summary}</p>
        <div className="mt-2 flex flex-wrap sm:mt-6 items-center gap-x-6 gap-y-2 font-display font-semibold">
          <NxLink
            to={`/projects/${project.slug}`}
            className="group inline-flex min-h-11 items-center gap-2 underline decoration-1 underline-offset-[0.35em]"
          >
            View case<span className="sr-only"> of {project.client}</span>
            <FoldArrow />
          </NxLink>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('portfolio_click', { project: project.slug, source: 'card' })}
            className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-[0.35em]"
          >
            Visit website<span className="sr-only"> of {project.client}, opens in a new tab</span>
          </a>
        </div>
        <p className="mt-1 text-[0.875rem] sm:mt-4 opacity-85">{relationshipLabel[project.relationship]}</p>
      </div>
    </article>
  );
}
