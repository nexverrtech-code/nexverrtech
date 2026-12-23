import { Suspense, type ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/hero/Hero';
import { Reveal } from '@/components/effects/Reveal';
import { ClientWall } from '@/components/sections/ClientWall';
import { CompanyIntro } from '@/components/sections/CompanyIntro';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { MilestoneList } from '@/components/sections/Milestones';
import { FounderStory } from '@/components/sections/FounderStory';
import { RegionSection } from '@/components/sections/RegionSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { NxLink } from '@/components/ui/NxLink';
import { generalFaqs } from '@/data/company';
import { useSeo } from '@/hooks/useSeo';
import { deferred } from '@/lib/deferred';
import { homeSeo } from '@/lib/routeSeo';
import { cn } from '@/lib/utils';

const DigitalJourney = deferred('journey', () => import('@/components/sections/DigitalJourney'));
const ServiceNavigator = deferred('services', () => import('@/components/sections/ServiceNavigator'));
const IndustryStories = deferred('industries', () => import('@/components/sections/IndustryStories'));
const ProjectGallery = deferred('gallery', () => import('@/components/sections/ProjectGallery'));
const AnatomySection = deferred('anatomy', () => import('@/components/sections/AnatomySection'));
const ArchitectureSection = deferred('architecture', () => import('@/components/sections/ArchitectureSection'));
const EnquirySection = deferred('enquiry', () => import('@/components/sections/EnquirySection'));

/** Statically rendered like the rest of the page; its code loads on approach. */
function Late({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn('nx-section', className)}>
      <Suspense fallback={<div className="min-h-[40rem]" />}>{children}</Suspense>
    </section>
  );
}

export default function Home() {
  useSeo(homeSeo());

  return (
    <>
      <Hero />
      <ClientWall />
      <CompanyIntro />
      <Late id="journey" className="pt-0">
        <DigitalJourney />
      </Late>
      <Late id="services" className="nx-tone-lavender">
        <ServiceNavigator />
      </Late>
      <Late id="industries">
        <IndustryStories />
      </Late>
      <Late id="gallery" className="pt-0">
        <ProjectGallery />
      </Late>
      <Late id="anatomy" className="nx-tone-powder">
        <AnatomySection />
      </Late>
      <Late id="architecture">
        <ArchitectureSection />
      </Late>
      <ProcessSteps />

      <section className="nx-tone-blush nx-section" aria-labelledby="milestones-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="milestones-heading" className="text-section">
              Milestones so far
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink-muted">
              A young company with a short list. We add to it only when something has happened.
            </p>
            <p className="mt-6">
              <NxLink to="/updates" className="nx-link">
                All updates
              </NxLink>
            </p>
          </Reveal>
          <MilestoneList />
        </Container>
      </section>

      <FounderStory />
      <RegionSection />
      <FaqSection faqs={generalFaqs} title="Before you ask" />

      <section id="enquiry" aria-labelledby="enquiry-heading" className="nx-aurora-mid nx-section">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="enquiry-heading" className="text-section">
              Tell us what should be easier
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink-muted">
              A few sentences are enough. We will come back with questions, an approach and an
              honest view of what it needs.
            </p>
          </Reveal>
          <div className="nx-card bg-white/85 p-5 sm:p-10">
            <Suspense fallback={<div className="min-h-[40rem]" />}>
              <EnquirySection />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
