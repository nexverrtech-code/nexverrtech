import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { NxLink } from '@/components/ui/NxLink';
import { FoldDivider } from '@/components/brand/FoldMark';
import {
  footerAreaLinks,
  footerCompanyLinks,
  footerServiceLinks,
  footerSolutionLinks,
  legalLinks,
  type NavLink,
} from '@/data/navigation';
import { contactConfig, siteConfig } from '@/lib/config';
import { createWhatsAppDirectUrl } from '@/lib/whatsapp';
import { createMailtoLink } from '@/lib/email';
import { track } from '@/lib/analytics';

const row = 'inline-flex min-h-8 sm:min-h-9 items-center text-[0.9375rem] text-ink-muted transition sm:text-base-colors hover:text-violet-deep';

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="text-[1.0625rem]">{title}</h2>
      <ul className="mt-1.5 flex flex-col sm:mt-3">
        {links.map((link, index) => (
          // Phones show the first four and the "All" link that closes the list.
          <li key={link.to} className={index > 3 && index < links.length - 1 ? 'max-sm:hidden' : undefined}>
            <NxLink to={link.to} className={row}>
              {link.label}
            </NxLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Contact rows appear only when their value is configured. */
export function Footer() {
  const whatsappUrl = createWhatsAppDirectUrl();
  const mailtoUrl = createMailtoLink('Project enquiry');

  return (
    <footer>
      <FoldDivider />
      <Container className="pb-10 pt-14">
        <div className="grid gap-7 sm:gap-12 lg:grid-cols-[1.35fr_2.65fr] lg:gap-16">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 font-display text-[1.125rem] sm:mt-6 sm:text-[1.375rem] font-semibold leading-snug tracking-tight">
              {siteConfig.tagline}
            </p>
            <address className="mt-1 flex flex-col items-start sm:mt-5 not-italic text-ink-muted">
              <span className="py-1">{siteConfig.location}</span>
              {mailtoUrl ? (
                <a href={mailtoUrl} onClick={() => track('email_click', { source: 'footer' })} className={`${row} break-all`}>
                  {contactConfig.email}
                </a>
              ) : null}
              {contactConfig.isPhoneConfigured ? (
                <a
                  href={`tel:${contactConfig.phone.replace(/[^\d+]/g, '')}`}
                  onClick={() => track('phone_click', { source: 'footer' })}
                  className={`${row} nx-num`}
                >
                  {contactConfig.phone}
                </a>
              ) : null}
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { source: 'footer' })}
                  className={row}
                >
                  WhatsApp
                </a>
              ) : null}
            </address>
            {siteConfig.socialProfiles.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-x-5">
                {siteConfig.socialProfiles.map((profile) => (
                  <li key={profile.url}>
                    <a href={profile.url} target="_blank" rel="noopener noreferrer" className={row}>
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-y-10 md:grid-cols-4">
            <Column title="Services" links={footerServiceLinks} />
            <Column title="Industries" links={footerSolutionLinks} />
            <Column title="Areas" links={footerAreaLinks} />
            <Column title="Company" links={footerCompanyLinks} />
          </nav>
        </div>

        <div className="mt-8 sm:mt-14 flex flex-col gap-2 border-t border-hairline pt-6 text-[0.9375rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="nx-num">{__BUILD_YEAR__}</span> {siteConfig.name}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legalLinks.map((link) => (
              <li key={link.to}>
                <NxLink to={link.to} className={row}>
                  {link.label}
                </NxLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
