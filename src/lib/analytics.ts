import { analyticsConfig } from './config';

/**
 * Google Analytics 4. With `VITE_GA_MEASUREMENT_ID` unset every function here
 * does nothing: no script, no request, no cookie.
 */
export type AnalyticsEvent =
  | 'page_view'
  | 'service_view'
  | 'industry_view'
  | 'location_view'
  | 'project_view'
  | 'contact_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'phone_click'
  | 'form_start'
  | 'form_submit'
  | 'generate_lead'
  | 'service_cta_click'
  | 'start_project_click'
  | 'goal_select'
  | 'portfolio_click'
  | 'web_vitals';

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** gtag.js only reads `arguments` objects; a plain array is ignored. */
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

let initialised = false;

export function initAnalytics(): void {
  if (initialised || !analyticsConfig.isEnabled || typeof document === 'undefined') return;
  initialised = true;

  gtag('js', new Date());
  // Page views are sent by `trackPageView`, so in-app navigation counts too.
  gtag('config', analyticsConfig.measurementId, { send_page_view: false });

  // The queue above survives until the script arrives, so it can wait for idle.
  window.setTimeout(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsConfig.measurementId)}`;
    document.head.appendChild(script);
  }, 2500);

  void import('web-vitals').then(({ onCLS, onINP, onLCP }) => {
    for (const listen of [onCLS, onINP, onLCP]) {
      listen(({ name, value, rating, id }) =>
        track('web_vitals', {
          metric_name: name,
          metric_value: Math.round(name === 'CLS' ? value * 1000 : value),
          metric_rating: rating,
          metric_id: id,
          non_interaction: true,
        }),
      );
    }
  });
}

export function track(event: AnalyticsEvent, params: EventParams = {}): void {
  if (!analyticsConfig.isEnabled || typeof window === 'undefined') return;
  gtag('event', event, Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== '')));
  // GA4's own conversion name, so the goal needs no custom set-up.
  if (event === 'form_submit') gtag('event', 'generate_lead', { method: params.channel, source: params.source });
}

const DETAIL_VIEWS: Record<string, AnalyticsEvent> = {
  services: 'service_view',
  solutions: 'industry_view',
  locations: 'location_view',
  projects: 'project_view',
};

export function trackPageView(path: string, title: string): void {
  track('page_view', { page_path: path, page_title: title, page_location: `${window.location.origin}${path}` });
  const [, section, slug] = path.split('/');
  if (slug && DETAIL_VIEWS[section]) track(DETAIL_VIEWS[section], { item: slug });
}
