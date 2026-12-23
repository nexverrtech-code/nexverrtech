import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/effects/Reveal';
import type { Faq } from '@/data/faq';

interface FaqSectionProps {
  faqs: Faq[];
  title?: string;
  /** Unique id so more than one section can never collide on a page. */
  id?: string;
  children?: ReactNode;
}

/**
 * Native `<details>`: keyboard support and find-in-page work without scripts,
 * and the answers stay in the HTML, which is what makes the matching FAQ
 * structured data honest.
 */
export function FaqSection({ faqs, title = 'Questions, answered directly', id = 'faq', children }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="nx-section" aria-labelledby={`${id}-heading`}>
      <Container className="grid gap-6 sm:gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id={`${id}-heading`} className="text-section">
            {title}
          </h2>
          {children ? <div className="mt-5 max-w-prose text-ink-muted">{children}</div> : null}
        </Reveal>

        <div className="border-t border-[var(--nx-border-strong)]">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group border-b border-[var(--nx-border-strong)]" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-3.5 font-display text-[1.0625rem] font-semibold leading-snug text-ink transition sm:py-6 sm:text-[1.1875rem]-colors hover:text-violet-deep [&::-webkit-details-marker]:hidden">
                <h3 className="font-semibold tracking-tight">{faq.question}</h3>
                <Plus
                  className="mt-0.5 h-5 w-5 shrink-0 text-violet transition-transform duration-500 ease-smooth group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-prose pb-4 pr-6 sm:pb-7 sm:pr-10 text-ink-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
