import { cn } from '@/lib/utils';

/** A plain list with the brand's cut-corner marker. */
export function MarkList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-2 sm:gap-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3.5">
          <span aria-hidden="true" className="mt-[0.6rem] h-2 w-2 shrink-0 rounded-[3px_0_3px_0] bg-violet" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
