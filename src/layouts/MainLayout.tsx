import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { ScrollToTop } from '@/components/navigation/ScrollToTop';
import { FloatingWhatsApp } from '@/components/effects/FloatingWhatsApp';
import { InquiryHost } from '@/components/forms/InquiryHost';
import { RouteFallback } from '@/components/ui/RouteFallback';
import { Analytics } from '@/components/effects/Analytics';

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <Analytics />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <InquiryHost />
    </div>
  );
}
