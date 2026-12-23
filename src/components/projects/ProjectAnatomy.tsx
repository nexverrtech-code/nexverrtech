import { useState } from 'react';
import { m } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MotionProvider } from '@/components/effects/MotionProvider';
import { DesktopScreen } from '@/components/ui/Picture';
import { Wireframe } from './Wireframe';
import type { Project } from '@/data/projects';
import type { ProjectStory } from '@/data/projectStories';
import { cn } from '@/lib/utils';

const LAYERS = [
  { id: 'surface', name: 'Interface', hint: 'What visitors see' },
  { id: 'structure', name: 'Structure', hint: 'How the page is organised' },
  { id: 'function', name: 'Functionality', hint: 'What it can do' },
  { id: 'technology', name: 'Technology', hint: 'What it runs on' },
] as const;
type LayerId = (typeof LAYERS)[number]['id'];

function Detail({ layer, story }: { layer: LayerId; story: ProjectStory }) {
  if (layer === 'surface') {
    return (
      <div className="grid grid-cols-2 gap-4 sm:gap-5">
        <ul className="flex flex-col gap-2.5">
          {story.colours.map((colour) => (
            <li key={colour.name} className="flex items-center gap-3">
              <span className="nx-fold-sm h-7 w-8 shrink-0 sm:h-8 sm:w-10 ring-1 ring-black/15" style={{ background: colour.hex }} />
              <span>
                {colour.name} <span className="nx-num text-ink-faint max-sm:hidden">{colour.hex}</span>
              </span>
            </li>
          ))}
        </ul>
        <dl className="flex flex-col gap-3">
          {story.type.map((face) => (
            <div key={face.font}>
              <dt className="font-semibold text-ink">{face.font}</dt>
              <dd>{face.use}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (layer === 'structure') {
    return (
      <>
        <p>{story.decisions[0].text}</p>
        <p className="mt-3">
          <span className="font-semibold text-ink">Main sections:</span> {story.pages.join(', ')}
        </p>
      </>
    );
  }
  const list = layer === 'function' ? story.functions : story.tech;
  return (
    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
      {list.map((item) => (
        <li key={item} className="border-l-2 border-violet/40 pl-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Plane({ layer, project, story }: { layer: LayerId; project: Project; story: ProjectStory }) {
  if (layer === 'surface') {
    return <DesktopScreen slug={project.slug} client={project.client} alt="" sizes="(min-width: 1024px) 460px, 70vw" />;
  }
  if (layer === 'structure') return <Wireframe slug={project.slug} className="block w-full" />;
  const list = layer === 'function' ? story.functions.slice(0, 6) : story.tech;
  return (
    <div
      className={cn(
        'grid aspect-[16/10] content-center gap-[3%] p-[6%] font-display text-[clamp(0.5rem,1.6vw,0.875rem)] font-semibold leading-tight',
        layer === 'function' ? 'grid-cols-3 bg-mint' : 'grid-cols-2 bg-indigo text-white',
      )}
    >
      {list.map((item) => (
        <span key={item} className={cn('nx-fold-sm grid min-h-[3.6em] place-items-center p-2 text-center', layer === 'function' ? 'bg-white' : 'bg-white/10')}>
          {item}
        </span>
      ))}
    </div>
  );
}

/** A finished website taken apart into four layers. */
export default function ProjectAnatomy({ project, story }: { project: Project; story: ProjectStory }) {
  const [open, setOpen] = useState<LayerId>('surface');
  const active = LAYERS.findIndex((layer) => layer.id === open);

  return (
    <MotionProvider>
      <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div aria-hidden="true" className="relative mx-auto h-[16.5rem] w-full max-w-[19rem] sm:max-w-[34rem] [perspective:1600px] sm:h-[31rem]">
          {LAYERS.map((layer, index) => {
            const offset = index - active;
            return (
              <m.div
                key={layer.id}
                className="absolute left-[9%] top-[24%] w-[78%] overflow-hidden rounded-[0.75rem] bg-white shadow-[0_24px_50px_-30px_rgb(32_33_61/0.6)] ring-1 ring-black/10"
                style={{ zIndex: 10 - index, transformStyle: 'preserve-3d' }}
                initial={false}
                animate={{
                  rotateX: 50,
                  rotateZ: -30,
                  y: `${(index - 1.5) * 27 - (offset === 0 ? 12 : 0)}%`,
                  x: offset === 0 ? '7%' : '0%',
                  opacity: offset < 0 ? 0.22 : 1,
                }}
              >
                <Plane layer={layer.id} project={project} story={story} />
              </m.div>
            );
          })}
        </div>

        <div className="border-t border-[var(--nx-border-strong)]">
          {LAYERS.map((layer) => {
            const selected = layer.id === open;
            return (
              <div key={layer.id} className="border-b border-[var(--nx-border-strong)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-controls={`layer-${project.slug}-${layer.id}`}
                    onClick={() => setOpen(layer.id)}
                    className="flex w-full items-center justify-between gap-5 py-2.5 text-left sm:py-5"
                  >
                    <span>
                      <span className={cn('block text-[1.0625rem] transition sm:text-[1.25rem]-colors', selected && 'text-violet-deep')}>{layer.name}</span>
                      <span className="block font-sans text-[0.9375rem] font-normal tracking-normal sm:text-base text-ink-muted">{layer.hint}</span>
                    </span>
                    <Plus className={cn('h-5 w-5 shrink-0 text-violet transition-transform duration-500 ease-smooth', selected && 'rotate-45')} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`layer-${project.slug}-${layer.id}`}
                  className="grid transition-[grid-template-rows,visibility] duration-500 ease-smooth"
                  style={{ gridTemplateRows: selected ? '1fr' : '0fr', visibility: selected ? 'visible' : 'hidden' }}
                >
                  <div className="overflow-hidden text-base text-ink-muted">
                    <div className="pb-4 sm:pb-6">
                      <Detail layer={layer.id} story={story} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MotionProvider>
  );
}
