import { Container } from '@/components/ui/Container';
import { MilestoneList } from '@/components/sections/Milestones';
import { PageHero } from '@/components/sections/PageHero';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { useSeo } from '@/hooks/useSeo';
import { updatesSeo } from '@/lib/routeSeo';

const seo = updatesSeo();

export default function Updates() {
  useSeo(seo);
  return (
    <>
      <PageHero
        title="What has happened so far"
        description="Company news, releases and new case pages, newest first. Plans do not appear here until they are done."
        breadcrumbs={seo.breadcrumbs}
      />
      <section className="pb-[var(--nx-section)]" aria-label="Milestones">
        <Container className="max-w-4xl">
          <MilestoneList headingLevel="h2" />
        </Container>
      </section>
      <StartYourProject source="updates" />
    </>
  );
}
