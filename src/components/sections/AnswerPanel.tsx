import { Container } from '@/components/ui/Container';
import type { Faq } from '@/data/faq';

/** The question most visitors arrive with, answered before anything else. */
export function AnswerPanel({ faq }: { faq?: Faq }) {
  if (!faq) return null;
  return (
    <section aria-labelledby="answer-heading">
      <Container>
        <div className="nx-fold grid gap-4 border border-white bg-[linear-gradient(100deg,var(--nx-lavender),var(--nx-powder))] p-5 sm:p-10 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
          <h2 id="answer-heading" className="text-sub">
            {faq.question}
          </h2>
          <p data-answer className="max-w-prose text-lead">{faq.answer}</p>
        </div>
      </Container>
    </section>
  );
}
