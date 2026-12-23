import { LegalPage } from './LegalPage';
import { privacyPolicy } from '@/data/legal';
import { useSeo } from '@/hooks/useSeo';
import { privacySeo } from '@/lib/routeSeo';

const seo = privacySeo();

export default function PrivacyPolicy() {
  useSeo(seo);
  return (
    <LegalPage
      document={privacyPolicy}
      breadcrumbs={seo.breadcrumbs}
      counterpart={{ label: 'Terms & Conditions', to: '/terms-and-conditions' }}
    />
  );
}
