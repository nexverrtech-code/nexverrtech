import { useRef, type ReactNode } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MotionProvider } from '@/components/effects/MotionProvider';
import { Wireframe } from '@/components/projects/Wireframe';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { projectMap } from '@/data/projects';
import { projectStories } from '@/data/projectStories';

const project = projectMap['cricbook'];
const story = projectStories['cricbook'];

const NEEDS = [
  'Find a free ground for Saturday evening',
  'Find another team to play against',
  'Split the fee before match day',
  'Let ground owners fill empty slots',
];

const CODE = [
  ['const match = await joinSlot({ slot, team });', 0],
  ['', 0],
  ['if (match.hasTwoTeams) {', 0],
  ['await collectShare(match.teams);', 1],
  ['await issueEntryPasses(match);', 1],
  ['}', 0],
] as const;

const frame = 'overflow-hidden rounded-[0.75rem] bg-white ring-1 ring-black/10';

const STEPS: { title: string; text: string; tone: string; visual: ReactNode }[] = [
  {
    title: 'A need, in plain words',
    text: 'Every project begins as a handful of sentences. We write them down exactly as people say them, because the wording usually contains the answer.',
    tone: 'var(--nx-powder)',
    visual: (
      <ul className="flex flex-col gap-3">
        {NEEDS.map((need, index) => (
          <li
            key={need}
            className="nx-fold-sm w-fit max-w-[90%] bg-white px-4 py-2.5 font-display text-[0.9375rem] sm:px-5 sm:py-3.5 sm:text-[1.0625rem] font-semibold ring-1 ring-black/5"
            style={{ marginLeft: `${[0, 12, 4, 16][index]}%` }}
          >
            {need}
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: 'A sketch of the screen',
    text: 'The four needs become a page. Search comes first, then sports, then open slots. At this point it is only boxes, which makes it easy to move them.',
    tone: 'var(--nx-lavender)',
    visual: (
      <div className={frame}>
        <Wireframe slug={project.slug} className="block w-full" />
      </div>
    ),
  },
  {
    title: 'A look of its own',
    text: 'Colour and type give the product a voice. CRICBOOK takes its greens from the outfield and its sand from the pitch.',
    tone: 'var(--nx-mint)',
    visual: (
      <div>
        <ul className="grid grid-cols-4 gap-2 sm:gap-3">
          {story.colours.map((colour) => (
            <li key={colour.hex}>
              <span className="nx-fold-sm block aspect-[3/4] ring-1 ring-black/10" style={{ background: colour.hex }} />
              <span className="mt-2 block text-[0.9375rem] font-medium">{colour.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-num text-[clamp(1.5rem,5vw,3.25rem)] font-extrabold leading-none tracking-tight" style={{ color: project.brand.ink }}>
          Book your game <span style={{ color: project.brand.accent }}>in minutes</span>
        </p>
      </div>
    ),
  },
  {
    title: 'Rules become code',
    text: 'When a second team joins, the fee is shared and passes go out. Rules like this live on the server, so every screen follows them.',
    tone: '#E4E1F7',
    visual: (
      <figure>
        <pre className="nx-fold whitespace-pre-wrap bg-indigo p-5 text-[0.8125rem] leading-[1.9] text-white sm:p-8 sm:text-base">
          <code>
            {CODE.map(([line, indent], index) => (
              <span key={index} className="block min-h-[1.9em]" style={{ paddingLeft: `${indent * 2}ch` }}>
                {line}
              </span>
            ))}
          </code>
        </pre>
        <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">Simplified for illustration.</figcaption>
      </figure>
    ),
  },
  {
    title: 'A product people can use',
    text: 'The same structure you saw as a sketch is now a live platform, on a desk or beside the pitch.',
    tone: 'var(--nx-blush)',
    visual: <ProjectStage project={project} sizes="(min-width: 1024px) 600px, 88vw" />,
  },
];

function Progress({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 60%', 'end 80%'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
  return (
    <div aria-hidden="true" className="h-0.5 w-full bg-[var(--nx-border)]">
      <m.div className="h-full origin-left bg-violet" style={{ scaleX }} />
    </div>
  );
}

/** One real product, told from requirement to release as stacking panels. */
export default function DigitalJourney() {
  const list = useRef<HTMLOListElement>(null);

  return (
    <MotionProvider>
      <Container>
        <SectionHeading id="journey-heading" split title="How a requirement becomes a product">
          <p>
            We will use CRICBOOK, a sports booking platform, as the example. Follow it from four
            sentences to a working product.
          </p>
        </SectionHeading>

        <div className="mt-12 hidden lg:block">
          <Progress target={list} />
        </div>
        {/* A swipeable row on phones and tablets, stacking panels on wide screens. */}
        <ol
          ref={list}
          tabIndex={0}
          aria-label="Five steps from requirement to product"
          className="nx-scroll-x -mx-5 mt-6 flex snap-x snap-mandatory gap-3 px-5 [scroll-padding-inline:1.25rem] sm:-mx-8 sm:gap-5 sm:px-8 sm:[scroll-padding-inline:2rem] lg:mx-0 lg:flex-col lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="w-[84%] shrink-0 snap-start sm:w-[62%] lg:sticky lg:w-auto"
              style={{ top: `calc(var(--nx-nav-height) + ${index * 0.85}rem)` }}
            >
              <div
                className="nx-fold grid h-full content-start items-center gap-8 border border-white p-5 sm:p-10 lg:min-h-[29rem] lg:content-center lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:p-14"
                style={{ background: step.tone }}
              >
                <div>
                  <p className="nx-num text-[1.0625rem] font-bold text-violet-deep">{index + 1} of 5</p>
                  <h3 className="mt-1 sm:mt-3 text-[clamp(1.25rem,0.9rem+1.7vw,2.375rem)] leading-tight">{step.title}</h3>
                  <p className="mt-2 max-w-prose text-ink-muted sm:mt-4">{step.text}</p>
                  {index === STEPS.length - 1 ? (
                    <p className="mt-5">
                      <NxLink to="/projects/cricbook" className="nx-link">
                        See the CRICBOOK case
                      </NxLink>
                    </p>
                  ) : null}
                </div>
                <div className="min-w-0">{step.visual}</div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </MotionProvider>
  );
}
