import { attachmentProblem, inquirySchema, MAX_FILE_BYTES } from '../src/components/forms/inquirySchema';

/**
 * Receives the enquiry form and emails it, with attachments, through Resend.
 *
 * Uses only the web-standard Request and Response, so the same function runs on
 * Cloudflare Pages, Workers, Vercel or Node. Nothing is stored. All settings are
 * server-side variables; none may carry the VITE_ prefix, which would publish them.
 */
export interface EnquiryEnv {
  /** Secret, and the only setting that is required. */
  RESEND_API_KEY?: string;
  /** Inbox that receives enquiries. Defaults to the public company address. */
  ENQUIRY_TO?: string;
  /** Sender. Its domain must be verified in Resend. */
  ENQUIRY_FROM?: string;
  /** Extra origins allowed to post, comma separated. The site's own is always allowed. */
  ENQUIRY_ORIGINS?: string;
}

const DEFAULT_TO = 'nexverrtech@gmail.com';
const DEFAULT_FROM = 'NEXVERR Website <enquiries@nexverrtech.com>';

const reply = (status: number, body: { ok: boolean; error?: string }, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });

const FAILED = 'We could not send your enquiry just now. Please try again in a few minutes.';

/** Control characters have no place in a one-line field or an email subject. */
const oneLine = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

export async function handleEnquiry(request: Request, env: EnquiryEnv): Promise<Response> {
  if (request.method !== 'POST') return reply(405, { ok: false, error: 'Method not allowed.' }, { Allow: 'POST' });

  // Browsers always send Origin on a cross-site POST, so other sites cannot use this form.
  const origin = request.headers.get('Origin');
  const allowed = [new URL(request.url).origin, ...(env.ENQUIRY_ORIGINS ?? '').split(',').map((item) => item.trim())];
  if (!origin || !allowed.includes(origin)) return reply(403, { ok: false, error: 'This form can only be sent from our website.' });

  const { RESEND_API_KEY } = env;
  if (!RESEND_API_KEY) {
    console.error('Enquiry endpoint is missing RESEND_API_KEY.');
    return reply(503, { ok: false, error: FAILED });
  }

  // Refuse oversized bodies before reading them. 100 kB covers the text fields.
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_FILE_BYTES + 100_000) {
    return reply(413, { ok: false, error: 'Those files are over 5 MB in total.' });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, error: 'The form could not be read.' });
  }

  // Hidden field people never see. Answer as if sent, so bots learn nothing.
  if (form.get('website')) return reply(200, { ok: true });

  const text = Object.fromEntries([...form.entries()].filter(([, value]) => typeof value === 'string'));
  const parsed = inquirySchema.safeParse(text);
  if (!parsed.success) return reply(422, { ok: false, error: parsed.error.issues[0].message });
  const values = parsed.data;

  const files = form.getAll('files').filter((item): item is File => typeof item !== 'string' && item.size > 0);
  const problem = attachmentProblem(files);
  if (problem) return reply(422, { ok: false, error: problem });

  const lines = [
    ['Name', values.name],
    ['Business', values.company],
    ['Email', values.email],
    ['Phone', values.phone],
    ['Service', values.service],
    ['Budget', values.budget],
    ['Timeline', values.timeline],
    ['Sent from', String(text.source ?? '').slice(0, 80)],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${oneLine(String(value))}`);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({
        from: env.ENQUIRY_FROM || DEFAULT_FROM,
        to: [env.ENQUIRY_TO || DEFAULT_TO],
        reply_to: values.email,
        subject: oneLine(`Website enquiry: ${values.service}, ${values.name}`).slice(0, 180),
        // Plain text on purpose: visitor input is never interpreted as HTML.
        text: `${lines.join('\n')}\n\n${values.message}\n`,
        attachments: await Promise.all(
          files.map(async (file) => ({
            filename: oneLine(file.name).replace(/[\\/]/g, '_').slice(-120),
            content: toBase64(new Uint8Array(await file.arrayBuffer())),
          })),
        ),
      }),
    });
    if (!response.ok) {
      // Resend says why, for example that the sending domain is not verified yet.
      const { message = '' } = (await response.json().catch(() => ({}))) as { message?: string };
      console.error(`Resend refused the enquiry: ${response.status} ${oneLine(String(message)).slice(0, 200)}`);
      return reply(502, { ok: false, error: FAILED });
    }
  } catch (error) {
    console.error('Enquiry could not be sent:', error instanceof Error ? error.name : 'unknown error');
    return reply(502, { ok: false, error: FAILED });
  }

  return reply(200, { ok: true });
}
