import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { NxLink } from '@/components/ui/NxLink';
import { TagLinks } from '@/components/ui/TagLinks';
import { FoldArrow } from '@/components/brand/FoldMark';

const POPULAR = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/solutions' },
  { label: 'Projects', to: '/projects' },
  { label: 'Technology', to: '/technology' },
  { label: 'Areas we serve', to: '/locations' },
  { label: 'Insights', to: '/blog' },
  { label: 'About', to: '/about' },
];

/** Used by the 404 page and by detail routes whose slug does not exist. */
export function NotFoundContent() {
  return (
    <section className="nx-aurora flex min-h-[85vh] items-center pb-20 pt-[calc(var(--nx-nav-height)+3rem)]">
      <Container className="grid items-center gap-7 sm:gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="nx-num text-[1.125rem] font-bold text-violet-deep">404</p>
          <h1 className="mt-3 text-title">This page took a different turn</h1>
          <p className="mt-6 max-w-prose text-lead text-ink-muted">
            The address does not match any page on this site. It may have moved, or the link may
            have a typing mistake.
          </p>
          <div className="mt-6 sm:mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/" size="lg">
              Go to the homepage
              <FoldArrow />
            </ButtonLink>
            <ButtonLink to="/contact" size="lg" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
          <nav aria-label="Popular pages" className="mt-7 sm:mt-12">
            <TagLinks links={POPULAR} />
          </nav>
          <p className="mt-6 text-ink-muted">
            Looking for a specific service?{' '}
            <NxLink to="/services" className="nx-link">
              See all twenty
            </NxLink>
          </p>
        </div>
        <svg viewBox="0 0 320 280" fill="none" aria-hidden="true" className="mx-auto w-full max-w-md max-lg:hidden">
          <path
            d="M40 244 V96 C40 34 96 28 122 64 L150 128"
            stroke="#6546D7"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M196 170 L206 194 C226 240 278 230 278 172 V44"
            stroke="#6546D7"
            strokeWidth="24"
            strokeLinecap="round"
            strokeOpacity=".28"
            strokeDasharray="1 38"
          />
        </svg>
      </Container>
    </section>
  );
}
