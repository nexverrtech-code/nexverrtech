import { Suspense, lazy, useEffect, useState } from 'react';
import { useInquiryState } from '@/context/inquiry';

const load = () => import('./InquiryModal');
const InquiryModal = lazy(load);

/**
 * Fetches the enquiry dialog in idle time and mounts it on first use. Kept
 * apart from the layout so opening it never re-renders the page.
 */
export function InquiryHost() {
  const { isOpen } = useInquiryState();
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    if (isOpen) setEverOpened(true);
  }, [isOpen]);

  useEffect(() => {
    if (typeof window.requestIdleCallback !== 'function') {
      const timer = window.setTimeout(load, 5000);
      return () => window.clearTimeout(timer);
    }
    // After the page has settled, so it never competes with the first paint.
    let handle = 0;
    const timer = window.setTimeout(() => {
      handle = window.requestIdleCallback(() => void load());
    }, 4000);
    return () => {
      window.clearTimeout(timer);
      if (handle) window.cancelIdleCallback(handle);
    };
  }, []);

  return everOpened ? (
    <Suspense fallback={null}>
      <InquiryModal />
    </Suspense>
  ) : null;
}
