import { Container } from '@/components/ui/Container';
import { MarkList } from '@/components/ui/List';
import { NxLink } from '@/components/ui/NxLink';
import { PageHero } from '@/components/sections/PageHero';
import type { LegalDocument } from '@/data/legal';
import type { Crumb } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

interface LegalPageProps {
  document: LegalDocument;
  breadcrumbs: Crumb[];
  /** The other legal page, linked at the foot. */
  counterpart: { label: string; to: string };
}

export function LegalPage({ document, breadcrumbs, counterpart }: LegalPageProps) {
  return (
    <>
      <PageHero title={document.title} description={document.summary} breadcrumbs={breadcrumbs}>
        <p className="text-ink-muted">
          Effective from <time dateTime={document.effectiveDate}>{formatDate(document.effectiveDate)}</time>
        </p>
      </PageHero>
      <Container className="pb-[var(--nx-section)]">
        <div className="max-w-prose">
          {document.sections.map((section) => (
            <section key={section.heading} className="mb-8 sm:mb-12">
              <h2 className="text-sub">{section.heading}</h2>
              <div className="nx-prose mt-4 text-ink-muted">
                {section.paragraphs?.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
              </div>
              {section.bullets ? <MarkList items={section.bullets} className="mt-4 text-ink-muted" /> : null}
            </section>
          ))}
          <p className="border-t border-hairline pt-6">
            See also:{' '}
            <NxLink to={counterpart.to} className="nx-link">
              {counterpart.label}
            </NxLink>
          </p>
        </div>
      </Container>
    </>
  );
}
