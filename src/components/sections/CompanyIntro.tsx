import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { siteConfig } from '@/lib/config';

/** Who we are, in one factual paragraph an answer engine could quote. */
export function CompanyIntro() {
  return (
    <section className="nx-section" aria-labelledby="intro-heading">
      <Container className="grid gap-6 sm:gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <h2 id="intro-heading" className="text-section">
            Technology that understands your business starts with people who ask about it.
          </h2>
        </Reveal>
        <Reveal className="nx-prose text-lead text-ink-muted lg:col-span-6 lg:col-start-6">
          <p>
            {siteConfig.name} is a software and website development company based in Erode, Tamil
            Nadu. We design and build websites, custom software, ERP, billing systems, mobile apps
            and automation for businesses that have outgrown registers and spreadsheets.
          </p>
          <p className="max-sm:hidden">
            Before proposing anything, we look at how the work runs today: the bill book, the stock
            sheet, the message group where orders really arrive. The software is shaped around that.
          </p>
          <p>
            <NxLink to="/about" className="nx-link">
              Meet the company
            </NxLink>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
