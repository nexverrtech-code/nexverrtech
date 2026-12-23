import { NxLink } from '@/components/ui/NxLink';
import type { Crumb } from '@/lib/seo';
import { cn } from '@/lib/utils';

interface BreadcrumbsProps {
  /** Full trail including Home. The last item is the current page. */
  items: Crumb[];
  className?: string;
}

/**
 * Rendered from the same array that produces the BreadcrumbList structured data
 * in `routeSeo.ts`, so what a visitor sees and what a crawler reads agree.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn('min-w-0', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-ink-faint">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-ink">
                {item.name}
              </span>
            ) : (
              <NxLink to={item.path} className="py-1.5 transition-colors hover:text-violet-deep">
                {item.name}
              </NxLink>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
