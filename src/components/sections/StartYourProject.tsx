import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';
import { FoldArrow, FoldMark } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { useInquiry } from '@/context/inquiry';
import { track } from '@/lib/analytics';

interface StartYourProjectProps {
  title?: string;
  description?: string;
  /** Preselects the service in the inquiry form. */
  presetService?: string;
  /** Where this instance is rendered, for analytics. */
  source?: string;
}

/** The closing call to action on every inner page. */
export function StartYourProject({
  title = 'Tell us what you want to build',
  description = 'Describe the problem in your own words. We will reply with questions, an approach and an honest view of what it needs.',
  presetService,
  source = 'cta-section',
}: StartYourProjectProps) {
  const { openInquiry } = useInquiry();

  return (
    <section className="pb-[var(--nx-section)]" aria-labelledby="start-project-heading">
      <Container>
        <Reveal className="nx-fold relative overflow-hidden bg-indigo px-6 py-9 text-white sm:px-12 sm:py-20 lg:px-20">
          <FoldMark className="absolute -bottom-16 right-4 w-72 text-violet opacity-40 sm:right-16 sm:w-96" />
          <div className="relative max-w-2xl">
            <h2 id="start-project-heading" className="text-section">
              {title}
            </h2>
            <p className="mt-5 text-lead text-white/80">{description}</p>
            <div className="mt-6 sm:mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                variant="light"
                onClick={() => {
                  track('start_project_click', { source, service: presetService });
                  openInquiry(presetService);
                }}
              >
                Start an enquiry
                <FoldArrow />
              </Button>
              <ButtonLink
                to="/contact"
                size="lg"
                className="border border-white/35 bg-transparent hover:bg-white/10"
                onClick={() => track('contact_click', { source })}
              >
                Contact details
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
