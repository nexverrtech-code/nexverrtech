import { handleEnquiry, type EnquiryEnv } from '../../server/enquiry';

/** Cloudflare Pages Function, served at /api/enquiry. Ignored by other hosts. */
export const onRequest = ({ request, env }: { request: Request; env: EnquiryEnv }) => handleEnquiry(request, env);
