import { handleEnquiry, type EnquiryEnv } from '../server/enquiry';

/** Entry for Cloudflare Workers with static assets. See wrangler.example.jsonc. */
interface Env extends EnquiryEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  fetch(request: Request, env: Env): Promise<Response> {
    return new URL(request.url).pathname === '/api/enquiry' ? handleEnquiry(request, env) : env.ASSETS.fetch(request);
  },
};
