import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { releaseDeferred } from '@/lib/deferred';

/** New routes start at the top; the first load keeps the browser's position. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    releaseDeferred();
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
