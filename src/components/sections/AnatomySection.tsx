import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import ProjectAnatomy from '@/components/projects/ProjectAnatomy';
import { projectMap } from '@/data/projects';
import { projectStories } from '@/data/projectStories';
import { cn } from '@/lib/utils';

const CHOICES = ['zam-zam-pure-water-system', 'sri-aadhi-kumaran-batteries', 'cricbook'];

export default function AnatomySection() {
  const [slug, setSlug] = useState(CHOICES[0]);
  const project = projectMap[slug];

  return (
    <Container>
      <SectionHeading id="anatomy-heading" split title="Take a finished project apart">
        <p>Four layers sit behind every screen. Open each one to see what we can verify from the live website.</p>
      </SectionHeading>
      <div className="mt-6 sm:mt-10">
        <Tabs
          label="Choose a project"
          items={CHOICES.map((id) => ({ id, label: projectMap[id].client }))}
          value={slug}
          onChange={setSlug}
          className="nx-scroll-x -mx-5 flex gap-2 px-5 sm:mx-0 sm:flex-wrap sm:px-0"
          tabClassName={(selected) =>
            cn(
              'nx-fold-sm shrink-0 border px-4 py-2 text-base font-medium transition-colors',
              selected ? 'border-violet bg-violet text-white' : 'border-hairline bg-white/75 hover:border-violet',
            )
          }
          panelClassName="mt-5 sm:mt-8"
        >
          <ProjectAnatomy key={slug} project={project} story={projectStories[slug]} />
          <p className="mt-5 sm:mt-8 text-base">
            <NxLink to={`/projects/${slug}`} className="nx-link">
              Read the full {project.client} case
            </NxLink>
          </p>
        </Tabs>
      </div>
    </Container>
  );
}
