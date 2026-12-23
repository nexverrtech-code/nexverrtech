import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import BlueprintDiagram from './BlueprintDiagram';
import { architecture } from '@/data/blueprints';

export default function ArchitectureSection() {
  return (
    <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <h2 id="architecture-heading" className="text-section">
          What holds it all up
        </h2>
        <p className="mt-5 max-w-prose text-lead text-ink-muted">
          Good software is five quiet agreements between layers. Open each one to see what it is
          responsible for.
        </p>
        <p className="mt-6">
          <NxLink to="/technology" className="nx-link">
            See three product blueprints
          </NxLink>
        </p>
      </Reveal>
      <BlueprintDiagram blueprint={architecture} />
    </Container>
  );
}
