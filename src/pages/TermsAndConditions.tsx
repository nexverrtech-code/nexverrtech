import { LegalPage } from './LegalPage';
import { termsAndConditions } from '@/data/legal';
import { useSeo } from '@/hooks/useSeo';
import { termsSeo } from '@/lib/routeSeo';

const seo = termsSeo();

export default function TermsAndConditions() {
  useSeo(seo);
  return (
    <LegalPage
      document={termsAndConditions}
      breadcrumbs={seo.breadcrumbs}
      counterpart={{ label: 'Privacy Policy', to: '/privacy-policy' }}
    />
  );
}
