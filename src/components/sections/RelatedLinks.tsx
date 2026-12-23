import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { Reveal } from '@/components/effects/Reveal';
import { FoldArrow } from '@/components/brand/FoldMark';
import { cn } from '@/lib/utils';

export interface RelatedLink {
  label: string;
  to: string;
  description?: string;
}

interface RelatedLinksProps {
  title: string;
  description?: string;
  links: RelatedLink[];
  id?: string;
  className?: string;
}

/** Internal links that follow a real relationship in the data. */
export function RelatedLinks({ title, description, links, id = 'related', className }: RelatedLinksProps) {
  if (links.length === 0) return null;

  return (
    <section className={cn('py-[calc(var(--nx-section)*0.6)]', className)} aria-labelledby={`${id}-heading`}>
      <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 id={`${id}-heading`} className="text-[clamp(1.375rem,1.05rem+1.4vw,2.125rem)] leading-tight">
            {title}
          </h2>
          {description ? <p className="mt-3 max-w-prose text-ink-muted">{description}</p> : null}
        </Reveal>
        <ul className="border-t border-[var(--nx-border-strong)]">
          {links.map((link) => (
            <li key={link.to} className="border-b border-hairline">
              <NxLink to={link.to} className="group flex items-center justify-between gap-6 py-3 sm:py-5 transition-colors hover:text-violet-deep">
                <span>
                  <span className="block font-display text-[1.125rem] font-semibold">{link.label}</span>
                  {link.description ? <span className="mt-0.5 block text-base text-ink-muted">{link.description}</span> : null}
                </span>
                <FoldArrow className="text-violet" />
              </NxLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
