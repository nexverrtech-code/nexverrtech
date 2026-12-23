import { z } from 'zod';

/** One rule set for the browser and for `server/enquiry.ts`. */
export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name.').max(80, 'Please use a shorter name.'),
  company: z.string().trim().max(120, 'Please shorten the business name.').optional(),
  email: z
    .string()
    .trim()
    .min(1, 'Add an email address so we can reply.')
    .max(160, 'That email address is too long.')
    .email('Check the email address. It should look like name@company.com.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Add a phone number we can reach you on.')
    .max(20, 'That number is too long.')
    .regex(/^[+\d][\d\s\-()]*$/, 'Use digits and spaces only, with + for a country code.'),
  service: z.string().trim().min(1, 'Choose the closest service. We can refine it together.').max(80),
  budget: z.string().trim().max(60).optional(),
  timeline: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(12, 'Add a sentence or two about the project.')
    .max(3000, 'Please keep this under 3,000 characters.'),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;

export const budgetOptions = [
  'Not sure yet',
  'Under ₹50,000',
  '₹50,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  'Above ₹5,00,000',
];

export const timelineOptions = ['As soon as possible', 'Within a month', '1–3 months', '3+ months', 'Just exploring'];

/* ------------------------------------------------------------- attachments */

export const MAX_FILES = 3;
/** Total across all files. */
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'png', 'jpg', 'jpeg', 'webp'];

export function attachmentProblem(files: { name: string; size: number }[]): string | null {
  if (files.length > MAX_FILES) return `You can attach up to ${MAX_FILES} files.`;
  const wrong = files.find((file) => !ACCEPTED_EXTENSIONS.includes(file.name.split('.').pop()?.toLowerCase() ?? ''));
  if (wrong) return `${wrong.name} is not a supported file type.`;
  if (files.reduce((total, file) => total + file.size, 0) > MAX_FILE_BYTES) return 'Those files are over 5 MB in total.';
  return null;
}
