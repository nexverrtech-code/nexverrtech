import type { ReactNode } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { PageHero } from '@/components/sections/PageHero';
import { branches } from '@/data/branches';
import { contactConfig } from '@/lib/config';
import { createWhatsAppDirectUrl } from '@/lib/whatsapp';
import { createMailtoLink } from '@/lib/email';
import { useSeo } from '@/hooks/useSeo';
import { contactSeo } from '@/lib/routeSeo';
import { track, type AnalyticsEvent } from '@/lib/analytics';

const seo = contactSeo();

const NEXT = [
  'We read your message and reply with questions, usually about how the work runs today.',
  'If it is a fit, we describe the approach, what it depends on and roughly what it takes.',
  'Nothing is committed until the scope and price are written down and agreed.',
];

function Channel({ href, icon, title, text, event, external }: { href: string; icon: ReactNode; title: string; text: string; event: AnalyticsEvent; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={() => track(event, { source: 'contact' })}
      className="group flex items-center gap-4 border-b border-hairline py-4 transition-colors hover:text-violet-deep"
    >
      <span className="nx-fold-sm grid h-12 w-12 shrink-0 place-items-center bg-lavender text-violet-deep">{icon}</span>
      <span className="min-w-0">
        <span className="block font-display text-[1.0625rem] font-semibold">{title}</span>
        <span className="block break-words text-ink-muted">{text}</span>
      </span>
    </a>
  );
}

export default function Contact() {
  useSeo(seo);
  const whatsappUrl = createWhatsAppDirectUrl();
  const mailtoUrl = createMailtoLink('Project enquiry');

  return (
    <>
      <PageHero
        title="Tell us what should be easier"
        description="Share the problem, not a specification. We will come back with what we would build, how long it takes and what it depends on."
        breadcrumbs={seo.breadcrumbs}
        className="!pb-12"
      />
      <section className="pb-[var(--nx-section)]" aria-label="Enquiry form and contact details">
        <Container className="grid gap-8 sm:gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div className="nx-card p-5 sm:p-10">
            <h2 className="text-sub">Project enquiry</h2>
            <p className="mb-8 mt-2 text-ink-muted">Budget and timeline can stay blank if you are still working them out.</p>
            <InquiryForm source="contact" />
          </div>

          <div className="flex flex-col gap-7 sm:gap-12">
            {whatsappUrl || mailtoUrl || contactConfig.isPhoneConfigured ? (
              <div>
                <h2 className="text-sub">Reach us directly</h2>
                <div className="mt-4 border-t border-[var(--nx-border-strong)]">
                  {whatsappUrl ? (
                    <Channel external href={whatsappUrl} event="whatsapp_click" icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} title="WhatsApp" text="Opens a chat with us" />
                  ) : null}
                  {contactConfig.isPhoneConfigured ? (
                    <Channel href={`tel:${contactConfig.phone.replace(/[^\d+]/g, '')}`} event="phone_click" icon={<Phone className="h-5 w-5" aria-hidden="true" />} title="Phone" text={contactConfig.phone} />
                  ) : null}
                  {mailtoUrl ? (
                    <Channel href={mailtoUrl} event="email_click" icon={<Mail className="h-5 w-5" aria-hidden="true" />} title="Email" text={contactConfig.email} />
                  ) : null}
                </div>
              </div>
            ) : null}

            {branches.map((branch) => (
              <div key={branch.id}>
                <h2 className="text-sub">Office</h2>
                <address className="mt-3 not-italic text-ink-muted">
                  {branch.address ? `${branch.address}, ` : ''}
                  {branch.city}, {branch.state}, {branch.country}
                </address>
                {branch.mapUrl ? (
                  <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="nx-link mt-1 inline-flex min-h-11 items-center">
                    Open {branch.city} in Maps<span className="sr-only">, opens in a new tab</span>
                  </a>
                ) : null}
              </div>
            ))}

            <div>
              <h2 className="text-sub">What happens next</h2>
              <ol className="mt-4 flex flex-col gap-5">
                {NEXT.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_1fr]">
                    <span className="nx-num text-[1.0625rem] font-bold text-violet-deep">{index + 1}</span>
                    <span className="text-ink-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
