import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';
import { FoldArrow } from '@/components/brand/FoldMark';
import { useInquiry } from '@/context/inquiry';
import { track } from '@/lib/analytics';
import { VisionScene } from './VisionScene';

const STAGES = [
  { label: 'Business idea', text: 'Loose needs, habits and hopes. We listen for the shape they share.' },
  { label: 'Product design', text: 'The pieces find their places as a wireframe you can question.' },
  { label: 'Architecture', text: 'Rules, records and hosting are planned beneath the screen.' },
  { label: 'Development', text: 'The plan becomes working, tested code in short stages.' },
  { label: 'Digital experience', text: 'One product, comfortable on a desk and in a hand.' },
  { label: 'Business growth', text: 'It goes live, then keeps moving with the business.' },
];
const LAST = STAGES.length - 1;
const STEP_MS = 2400;

/** The signature opening. The heading is plain HTML and never animates. */
export function Hero() {
  const { openInquiry } = useInquiry();
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scene = useRef<HTMLDivElement>(null);

  // Plays through once, when the scene is on screen and motion is welcome.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage(LAST);
      return;
    }
    const node = scene.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (stage >= LAST) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStage((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, stage]);

  const finished = stage === LAST && !playing;
  const toggle = () => {
    if (finished) {
      setStage(0);
      setPlaying(true);
    } else {
      setPlaying((value) => !value);
    }
  };
  const ControlIcon = playing ? Pause : finished ? RotateCcw : Play;
  const controlLabel = playing ? 'Pause' : finished ? 'Replay' : 'Play';

  return (
    <section className="nx-aurora overflow-hidden pb-6 pt-[calc(var(--nx-nav-height)+1.25rem)] sm:pb-14 lg:pb-20 lg:pt-[calc(var(--nx-nav-height)+2.5rem)]">
      <Container className="grid items-center gap-3 sm:gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-8">
        <div className="lg:py-10">
          <h1 className="text-display font-extrabold">
            Your Vision. <span className="block">Our Technology.</span>{' '}
            <span className="block text-violet">Extraordinary Possibilities.</span>
          </h1>
          <p className="mt-4 max-w-[34rem] sm:mt-7 text-lead text-ink-muted">
            We design and develop powerful digital experiences, intelligent software and scalable
            technology solutions that help businesses grow.
          </p>
          <div className="mt-6 sm:mt-9 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <Button
              size="lg"
              onClick={() => {
                track('start_project_click', { source: 'hero' });
                openInquiry();
              }}
            >
              Let&rsquo;s Build Something
              <FoldArrow />
            </Button>
            <ButtonLink to="/projects" size="lg" variant="secondary">
              Explore Our Work
            </ButtonLink>
          </div>
        </div>

        <div ref={scene} className="max-sm:mx-auto max-sm:w-full max-sm:max-w-[17.5rem] lg:-mr-10 xl:-mr-20">
          <VisionScene stage={stage} />
        </div>
      </Container>

      <Container className="mt-1 sm:mt-8 lg:mt-4">
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-[1.0625rem]">From Vision to Reality</h2>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium text-ink-muted transition-colors hover:text-violet-deep"
          >
            <ControlIcon className="h-4 w-4" aria-hidden="true" />
            {controlLabel}
            <span className="sr-only"> the animation</span>
          </button>
        </div>
        <ol className="hv-rail mt-3 grid grid-cols-6 gap-2 sm:gap-3">
          {STAGES.map((item, index) => (
            <li key={item.label}>
              <button
                type="button"
                aria-current={index === stage ? 'step' : undefined}
                data-done={index <= stage && !(playing && index === stage)}
                data-filling={playing && index === stage}
                onClick={() => {
                  setPlaying(false);
                  setStage(index);
                }}
                className="relative block min-h-11 w-full pt-3 text-left"
              >
                <span className="nx-num block text-[0.9375rem] font-semibold text-violet lg:sr-only">
                  {index + 1}
                </span>
                <span
                  className={`sr-only text-[0.9375rem] font-semibold transition-colors lg:not-sr-only ${index === stage ? 'lg:text-ink' : 'lg:text-ink-faint'}`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-2 min-h-[3rem] text-ink-muted sm:min-h-0">
          <strong className="font-semibold text-ink lg:hidden">{STAGES[stage].label}. </strong>
          {STAGES[stage].text}
        </p>
      </Container>
    </section>
  );
}
