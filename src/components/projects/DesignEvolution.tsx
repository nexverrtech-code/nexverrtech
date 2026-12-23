import { useId, useState } from 'react';
import { DesktopScreen } from '@/components/ui/Picture';
import { Wireframe } from './Wireframe';
import type { Project } from '@/data/projects';

/** Drag from structure to finished screen, along the logo's diagonal. */
export function DesignEvolution({ project }: { project: Project }) {
  const id = useId();
  const [value, setValue] = useState(50);
  // The cut leans, so it has to travel past both edges to clear the frame.
  const edge = -20 + value * 1.4;

  return (
    <figure>
      <div className="nx-fold relative overflow-hidden bg-white ring-1 ring-black/10 focus-within:ring-4 focus-within:ring-violet/40">
        <Wireframe slug={project.slug} className="block w-full" />
        <div
          className="absolute inset-0"
          style={{ clipPath: `polygon(-20% 0, ${edge + 10}% 0, ${edge - 10}% 100%, -20% 100%)` }}
        >
          <DesktopScreen slug={project.slug} client={project.client} sizes="(min-width: 1280px) 1216px, 94vw" />
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          <line x1={edge + 10} y1="0" x2={edge - 10} y2="100" stroke="#6546D7" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          aria-hidden="true"
          className="nx-fold-sm pointer-events-none absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center bg-violet text-white"
          style={{ left: `${Math.min(97, Math.max(3, edge))}%` }}
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 5 L2.5 10 L7 15 M13 5 L17.5 10 L13 15" />
          </svg>
        </span>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label="Reveal the finished design"
          aria-valuetext={`${value}% finished design, ${100 - value}% structure`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[0.9375rem] text-ink-muted">
        <span>Drag, or use the arrow keys, to move between structure and finished screen.</span>
        <span>The structure is redrawn from the live page. It is not an original design file.</span>
      </figcaption>
    </figure>
  );
}
