# SEO and local authority plan

No one can promise a ranking position. This plan builds the evidence that search engines
and AI assistants rely on, starting with Erode.

## First two weeks

0. **Domain settings.** Fix HTTPS, `www` and AI crawler access as described in
   [DEPLOYMENT.md](DEPLOYMENT.md). Nothing else here works fully until they are done.
1. **Google Business Profile.** Claim NEXVERR TECHNOLOGIES in Erode. Primary category
   Software company, secondary Website designer. If customers do not visit an office, hide
   the address and set a service area. Never list an address you do not occupy.
2. **Search Console and Bing Webmaster Tools.** Verify, submit the sitemap, and request
   indexing for the home, Erode, website development and ERP pages.
3. **One set of details.** Use the same name, phone number and website everywhere. Record
   them in a shared note.
4. **Profiles.** Create the LinkedIn company page and any network you will keep active. Add
   the addresses to `socialProfiles` in `src/lib/config.ts`.

## First three months

- **Reviews.** After each completed project, ask the client for an honest Google review.
  Do not pay, script or filter. Reply to every one.
- **Client links.** Ask clients whose website you built for a small credit link to their
  case page. Confirm the wording with them first.
- **Local listings.** Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, and Erode trade
  associations you belong to. A few complete listings are worth more than many weak ones.
- **Deeper case pages.** Add confirmed results and a named quote with written permission.
- **Articles.** One useful guide a month. Good starting topics: GST billing for textile
  traders, stock by lot and shade, turmeric commission accounting, choosing a clinic
  system, and keeping a website updated. Guides on
  choosing a software company, website cost, and billing versus ERP are already live.

## Which page answers which search

Each search has one main page, so pages do not compete. Check this before adding a page.
These are chosen by relevance. Replace guesses with Search Console data once it exists.

| Search | Page |
| --- | --- |
| software company in Erode | `/` |
| software and web development in Erode district | `/locations/erode` |
| website development company in Erode | `/services/website-development` |
| ERP software Erode | `/services/erp-systems` |
| billing software Erode | `/services/billing-inventory-systems` |
| mobile app development Erode | `/services/mobile-app-development` |
| textile or garment software, Erode and Tiruppur | `/solutions/textile-garments` |
| how to choose a software company | `/blog/how-to-choose-a-software-company-in-erode` |
| business website cost | `/blog/what-decides-the-cost-of-a-business-website` |
| billing vs accounting vs ERP | `/blog/billing-software-vs-accounting-software-vs-erp` |

## Ready-to-paste profile text

Use the same wording on Google, LinkedIn, Justdial and other listings.

- **Name:** NEXVERR TECHNOLOGIES
- **Website:** https://nexverrtech.com
- **Short:** Software and website development company in Erode, Tamil Nadu.
- **Long:** NEXVERR TECHNOLOGIES is a software development company in Erode, Tamil Nadu. We
  build websites, custom software, ERP, billing and inventory systems, mobile apps and
  business automation. We meet clients in Erode district in person and work with the rest of
  Tamil Nadu and India remotely. Every project starts with a written scope and price.
- **Services to list:** website development, custom software development, ERP systems,
  billing and inventory software, mobile app development, business automation.
- **Review request:** Thank you for working with us. If you have a minute, an honest Google
  review about how the project went would help other businesses. [link]

## Expansion

Move outward only when the previous stage has real evidence, such as a client, a visit or
a project in that area.

| Stage | Area | Add a page when |
| --- | --- | --- |
| 1 | Erode district | Live. Strengthen with local projects |
| 2 | Coimbatore, Tiruppur, Salem, Namakkal, Karur | Live. Add a project from each |
| 3 | Other Tamil Nadu districts | There is something specific and true to say |
| 4 | Neighbouring states, then India | There are clients or a clear remote offer |

Do not publish near-identical pages for 38 districts. Search engines treat them as doorway
pages, and they can harm the pages that work.

## AI search

Assistants quote short, factual passages with a clear source. Service, industry and
article pages already open with one, and `llms.txt` lists the key facts. That file is a
convention some tools read, not a ranking factor. Being mentioned on other trusted sites
matters more.

Keep it that way: answer in the first two sentences,
state who and where, and keep facts the same on every profile. Test monthly by asking
several assistants about software companies in Erode and note what they cite.

## Monthly check

| Measure | Where |
| --- | --- |
| Impressions and clicks by page and query | Search Console |
| Pages excluded from the index | Search Console |
| Calls, website clicks, direction requests | Business Profile |
| Leads by source page (`generate_lead`) | GA4 |
| Core Web Vitals from real visitors | Search Console, GA4 `web_vitals` |

Improve pages with many impressions and few clicks first. Expect the first clear trend
after about three months of steady work.
