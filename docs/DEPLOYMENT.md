# Deployment

## 1. Environment variables

Set these in the hosting dashboard, then rebuild. For a build on your own computer, put them
in `.env`; `.env.example` is only a template and is never read. `VITE_` values are public.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `VITE_WHATSAPP_NUMBER` | Yes* | Digits only with country code, e.g. 91XXXXXXXXXX |
| `VITE_CONTACT_EMAIL` | Yes* | Public enquiry address |
| `VITE_CONTACT_PHONE` | No | Shown on the contact page and in schema |
| `VITE_SITE_URL` | No | Defaults to https://nexverrtech.com |
| `VITE_GA_MEASUREMENT_ID` | No | GA4. Blank loads no script |
| `VITE_GOOGLE_SITE_VERIFICATION` | No | Search Console token |
| `VITE_BING_SITE_VERIFICATION` | No | Bing Webmaster token |
| `VITE_ENQUIRY_ENDPOINT` | Yes | `/api/enquiry`. Sends the form through Resend, with attachments |
| `RESEND_API_KEY` | Yes | **Secret.** Server only, see step 3 |

*At least one contact channel is required. With none, the form is disabled and the build
prints a warning.

## 2. Cloudflare

The live domain answers from Cloudflare. Open the dashboard and check which type the
project is.

**Pages**

1. Build command `npm run build`, output directory `dist`.
2. `public/_headers`, `public/_redirects` and `404.html` are picked up automatically.
3. `functions/api/enquiry.ts` becomes `/api/enquiry` automatically.

**Workers with static assets**

1. Copy `deploy/wrangler.example.jsonc` to `wrangler.jsonc` in the project root.
2. Set `name` to the existing project's exact name. A wrong name creates a second project.
3. Keep `not_found_handling` as `404-page`. The previous site answered unknown addresses
   with status 200, which search engines treat as soft 404s.

**Domain settings, both types.** Checked on 22 December 2026, the live domain had three
problems that code cannot fix. In the Cloudflare dashboard for nexverrtech.com:

1. **SSL/TLS, Edge Certificates:** turn on Always Use HTTPS. `http://` currently answers 200
   instead of redirecting.
2. **Rules, Redirect Rules:** send `www.nexverrtech.com/*` to `https://nexverrtech.com/*` with
   status 301, keeping the path. Both addresses currently serve the site.
3. **AI crawler controls** (under Security or AI Crawl Control): allow AI crawlers. GPTBot,
   ClaudeBot, CCBot and Amazonbot currently receive 403, whatever `robots.txt` says. Turn off
   managed `robots.txt` too, if it is on, so ours is served unchanged.

Deploy to a preview address first and run the checks in step 4.

`vercel.json` carries the same rules if the site is ever moved to Vercel. The enquiry
function would then need a small `api/` wrapper around `server/enquiry.ts`.

## 3. Enquiry form by email, through Resend

The form posts to `/api/enquiry`, which emails nexverrtech@gmail.com with the visitor's
address as reply-to. If sending fails, the visitor sees an error, keeps what they typed and
can use the WhatsApp button.

1. Create a Resend account. In Domains, add `nexverrtech.com` and copy the DNS records it
   shows into Cloudflare DNS. Wait until Resend says Verified.
2. In Resend, create an API key with **Sending access** only, limited to that domain.
3. In the Cloudflare project settings, add `RESEND_API_KEY` as an encrypted secret for
   production. Never put it in `.env`, in the code or in a `VITE_` variable.
4. Add the build variable `VITE_ENQUIRY_ENDPOINT` with the value `/api/enquiry`, and
   redeploy.
5. Send a test enquiry with a PDF from the live site. Confirm it arrives, and check spam.
6. Add a Cloudflare rate limiting rule for `/api/enquiry`, for example 5 requests a minute
   for each address. The function itself does not limit repeat senders.

`ENQUIRY_TO` and `ENQUIRY_FROM` are optional and change the inbox and the sender. If mail
does not arrive, open the function logs: they show Resend's reason, such as an unverified
domain. On Cloudflare Pages, uploading only the `dist` folder in the dashboard leaves the
function out. Use a Git build or `npx wrangler pages deploy dist` from the project root.

To go back to WhatsApp and email drafts, leave `VITE_ENQUIRY_ENDPOINT` blank and rebuild.

It accepts up to 3 files, 5 MB in total. Privacy wording switches with the setting.

## 4. Check after deploying

```bash
curl -sI https://nexverrtech.com/services/erp-systems | head -20
```

Expect status 200 with no redirect, and a `content-security-policy` header.

```bash
curl -sI https://nexverrtech.com/not-a-page | head -1
```

Expect 404.

```bash
curl -sI http://www.nexverrtech.com/ | head -5
```

Expect 301 to an https address.

```bash
curl -s -o /dev/null -w "%{http_code}\n" -A "GPTBot/1.0" https://nexverrtech.com/
```

Expect 200, not 403.

```bash
curl -s https://nexverrtech.com/llms.txt | head -3
```

Expect plain text that starts with the company name, not HTML.

Then submit `https://nexverrtech.com/sitemap.xml` in Search Console and Bing, and tell the
IndexNow engines, which include Bing:

```bash
npm run indexnow
```

It sends only the public addresses in the live sitemap. Run it again after content changes.

## Going back

Use the host's rollback to the previous deployment. The original source is in
`backup/original-2026-12-22.zip`, which is ignored by Git. Copy it somewhere safe.
