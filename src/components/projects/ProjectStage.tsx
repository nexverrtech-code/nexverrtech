import type { Project } from '@/data/projects';
import { DesktopScreen, MobileScreen } from '@/components/ui/Picture';
import { cn } from '@/lib/utils';

interface ProjectStageProps {
  project: Project;
  sizes: string;
  priority?: boolean;
  phone?: boolean;
  /** Links the image to the same image on the next page during a transition. */
  shared?: boolean;
  className?: string;
}

/** A genuine preview: the live site on a desktop, with its phone view in front. */
export function ProjectStage({ project, sizes, priority, phone = true, shared, className }: ProjectStageProps) {
  return (
    <div className={cn('relative', phone && 'pb-[7%] pr-[9%]', className)}>
      <div
        className="overflow-hidden rounded-[0.75rem] ring-1 ring-black/10"
        style={shared ? ({ viewTransitionName: 'project-screen' } as React.CSSProperties) : undefined}
      >
        <DesktopScreen slug={project.slug} client={project.client} sizes={sizes} priority={priority} />
      </div>
      {phone ? (
        <div className="absolute bottom-0 right-0 w-[19%] overflow-hidden rounded-[0.6rem] shadow-[0_16px_40px_-16px_rgb(0_0_0/0.55)] ring-1 ring-black/15 sm:rounded-[0.9rem]">
          <MobileScreen slug={project.slug} client={project.client} sizes="(min-width: 1024px) 160px, 18vw" />
        </div>
      ) : null}
    </div>
  );
}
