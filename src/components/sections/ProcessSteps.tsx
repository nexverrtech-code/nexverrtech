import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/effects/Reveal';
import { approachSteps } from '@/data/approach';

const RISE = ['lg:pt-24', 'lg:pt-16', 'lg:pt-8', ''];

/** Four steps climbing the logo's diagonal. */
export function ProcessSteps({ title = 'How we work with you' }: { title?: string }) {
  return (
    <section className="nx-section" aria-labelledby="process-heading">
      <Container>
        <SectionHeading id="process-heading" title={title} />
        <ol className="mt-7 sm:mt-12 grid gap-x-6 gap-y-5 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:pt-6">
          {approachSteps.map((step, index) => (
            <Reveal as="li" key={step.id} delay={index * 0.08} className={RISE[index]}>
              <div className="grid h-full grid-cols-[1.75rem_1fr] content-start border-t-2 border-violet pt-3 sm:flex sm:flex-col sm:pt-5">
                <p className="nx-num text-[1.0625rem] font-bold text-violet-deep">{index + 1}</p>
                <h3 className="text-sub sm:mt-2">{step.title}</h3>
                <p className="col-start-2 mt-1 text-ink-muted sm:mt-3">{step.description}</p>
                <p className="col-start-2 mt-1 font-medium sm:mt-4">{step.output}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
