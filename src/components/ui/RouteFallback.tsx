import { FoldMark } from '@/components/brand/FoldMark';

/** Shown only when a page's code is slower than the link prefetch. */
export function RouteFallback() {
  return (
    <div className="grid min-h-[80vh] place-items-center" role="status">
      <FoldMark drawing className="w-16 text-violet" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
