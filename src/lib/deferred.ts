import { lazy, type ComponentType } from 'react';

const pending = new Set<() => void>();

/**
 * `lazy()` that also waits until its section is near the viewport.
 *
 * The section's HTML is already on the page from the static render; this only
 * delays downloading and hydrating its code. A long homepage therefore costs a
 * visitor the scripts for what they actually scroll to.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function deferred<T extends ComponentType<any>>(id: string, load: () => Promise<{ default: T }>) {
  return lazy(async () => {
    if (typeof window === 'undefined' || !document.getElementById(id)) return load();
    await nearViewport(id);
    // If the code cannot be fetched, never settle: React then leaves the
    // section's static HTML in place instead of taking the whole page down.
    return load().catch(() => new Promise<never>(() => {}));
  });
}

function nearViewport(id: string): Promise<void> {
  const node = document.getElementById(id);
  // Not in the HTML (client-side navigation): there is nothing to wait for.
  if (!node || typeof IntersectionObserver === 'undefined') return Promise.resolve();

  return new Promise((resolve) => {
    const finish = () => {
      observer.disconnect();
      pending.delete(finish);
      resolve();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) finish();
      },
      { rootMargin: '700px 0px' },
    );
    observer.observe(node);
    pending.add(finish);
  });
}

/**
 * Called when the visitor leaves a page. Sections they never reached would
 * otherwise wait forever on an element that no longer exists.
 */
export function releaseDeferred() {
  pending.forEach((finish) => finish());
}
