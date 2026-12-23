import { Fragment, useState } from 'react';
import { Plus } from 'lucide-react';
import type { Blueprint } from '@/data/blueprints';
import { cn } from '@/lib/utils';

const GROUNDS = ['var(--nx-lavender)', 'var(--nx-powder)', 'var(--nx-mint)', 'var(--nx-blush)', '#E4E1F7'];

/** Three ribbons between two layers, each carrying a signal. */
function Connector({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 600 34" preserveAspectRatio="none" aria-hidden="true" className="block h-3.5 w-full sm:h-8" fill="none">
      {[110, 300, 490].map((x, line) => {
        const path = `M${x} 0 C${x} 17 ${x + (line - 1) * -14} 17 ${x + (line - 1) * -14} 34`;
        return (
          <Fragment key={x}>
            <path d={path} stroke="#6546D7" strokeOpacity=".28" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path
              d={path}
              pathLength={1}
              className="nx-signal"
              style={{ animationDelay: `${index * -0.6 - line * 0.9}s` }}
              stroke="#6546D7"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </Fragment>
        );
      })}
    </svg>
  );
}

/** A layered system diagram. Open a layer to read what it is responsible for. */
export default function BlueprintDiagram({ blueprint }: { blueprint: Blueprint }) {
  const [open, setOpen] = useState(blueprint.layers[0].id);

  return (
    <ol aria-label={blueprint.name} className="mx-auto w-full">
      {blueprint.layers.map((layer, index) => {
        const selected = layer.id === open;
        const panel = `${blueprint.id}-${layer.id}`;
        return (
          <li key={layer.id}>
            {index > 0 ? <Connector index={index} /> : null}
            <div
              className={cn(
                'nx-fold border px-4 py-3 transition-[border-color] duration-300 sm:p-7',
                selected ? 'border-violet' : 'border-white',
              )}
              style={{ background: GROUNDS[index % GROUNDS.length] }}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-controls={panel}
                  onClick={() => setOpen(layer.id)}
                  className="grid w-full items-center gap-3 text-left sm:gap-4 sm:grid-cols-[11rem_1fr]"
                >
                  <span className="flex min-h-8 items-center justify-between text-[1.0625rem] sm:text-[1.1875rem]">
                    {layer.name}
                    <Plus
                      className={cn('h-4 w-4 text-violet transition-transform duration-500 ease-smooth sm:hidden', selected && 'rotate-45')}
                      aria-hidden="true"
                    />
                  </span>
                  <span className={cn('grid grid-cols-3 gap-2', !selected && 'max-sm:hidden')}>
                    {layer.nodes.map((node) => (
                      <span
                        key={node}
                        className="nx-fold-sm grid min-h-11 sm:min-h-14 place-items-center bg-white/85 px-2 py-2 text-center font-sans text-[0.875rem] font-medium leading-tight tracking-normal text-ink sm:text-[0.9375rem]"
                      >
                        {node}
                      </span>
                    ))}
                  </span>
                </button>
              </h3>
              <div
                id={panel}
                className="grid transition-[grid-template-rows,visibility] duration-500 ease-smooth"
                style={{ gridTemplateRows: selected ? '1fr' : '0fr', visibility: selected ? 'visible' : 'hidden' }}
              >
                <p className="overflow-hidden text-base text-ink-muted sm:ml-[12rem]">
                  <span className="block pt-4">{layer.text}</span>
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
