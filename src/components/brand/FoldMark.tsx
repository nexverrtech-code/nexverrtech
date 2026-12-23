import { cn } from '@/lib/utils';

/**
 * The logo reduced to one stroke: up the left stem, through the fold, up the
 * right stem and out through the arrow. Used wherever the brand needs to move.
 */
const PATH =
  'M18 98 V38 C18 14 40 12 50 26 L74 82 C82 100 102 96 102 74 V20 M88 33 L102 18 L116 33';

export function FoldMark({ className, drawing = false }: { className?: string; drawing?: boolean }) {
  return (
    <svg
      viewBox="0 0 128 112"
      fill="none"
      aria-hidden="true"
      className={cn(drawing && 'nx-draw', className)}
    >
      <path
        d={PATH}
        pathLength={1}
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The arrowhead cut from the logo. Every action on the site ends in it. */
export function FoldArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn('nx-arrow h-3.5 w-3.5 shrink-0', className)}>
      <path
        d="M4 3.5 H12.5 V12 M12.2 3.8 L3.5 12.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Section divider: a ribbon that travels, folds once and carries on. */
export function FoldDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('mx-auto h-16 max-w-content px-5 sm:px-8', className)}>
      <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="h-full w-full" fill="none">
        <path
          d="M0 50 H540 C566 50 566 14 592 14 L628 50 C644 62 654 40 654 14 H1200"
          stroke="url(#nx-divider)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <defs>
          <linearGradient id="nx-divider" x1="0" x2="1200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6546D7" stopOpacity="0" />
            <stop offset=".5" stopColor="#6546D7" stopOpacity=".7" />
            <stop offset="1" stopColor="#6546D7" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
