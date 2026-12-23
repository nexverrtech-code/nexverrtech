const KEY = 'nx-reloaded-at';

/** True when a code file could not be fetched, usually because a new version was just published. */
export const isMissingFile = (error: unknown) =>
  /dynamically imported module|importing a module script|unable to preload/i.test(error instanceof Error ? error.message : '');

/** Reloads to pick up the current version. At most once a minute, so it can never loop. */
export function reloadOnce(): boolean {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 60_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    // No storage means no way to stop a loop, so do not start one.
    return false;
  }
  window.location.reload();
  return true;
}
