import type { InquiryFormValues } from '@/components/forms/inquirySchema';
import { enquiryConfig } from './config';

export type SubmitResult = { ok: true } | { ok: false; error: string };

const FALLBACK = 'We could not send your enquiry. Check your connection and try again.';

/** Posts the enquiry to the configured endpoint. Success means the server accepted it. */
export async function submitEnquiry(
  values: InquiryFormValues,
  files: File[],
  trap: string,
  source: string,
): Promise<SubmitResult> {
  const body = new FormData();
  for (const [key, value] of Object.entries(values)) if (value) body.append(key, value);
  body.append('website', trap);
  body.append('source', source);
  files.forEach((file) => body.append('files', file, file.name));

  try {
    const response = await fetch(enquiryConfig.endpoint, {
      method: 'POST',
      body,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(30_000),
    });
    const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (response.ok && data?.ok) return { ok: true };
    return { ok: false, error: data?.error ?? FALLBACK };
  } catch {
    return { ok: false, error: FALLBACK };
  }
}
