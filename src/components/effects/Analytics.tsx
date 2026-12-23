import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnalytics, trackPageView } from '@/lib/analytics';

/** Boots measurement and reports one view per route. Renders nothing. */
export function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => initAnalytics(), []);

  useEffect(() => {
    // Next frame, so `document.title` already belongs to the new page.
    const frame = requestAnimationFrame(() => trackPageView(pathname, document.title));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
