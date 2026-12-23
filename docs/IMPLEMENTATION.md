# Implementation summary, 22 December 2026

## Pages

70 pages plus a 404: home, 20 services, 16 industries, 8 locations, 10 projects, articles,
technology, updates, about, contact, legal, and the index of each group. All existing
addresses were kept.

## Experiences

Vision to Reality hero, digital journey, project gallery, project anatomy, industry
stories, product blueprints, structure-to-screen comparison, goal-based service
navigation, architecture explorer, founder story, enquiry form and milestones. Each works
by keyboard and has a still version for people who prefer reduced motion.

The structure view in the comparison is redrawn from the live page. No original design
files were available, and the page says so.

## Search

Complete HTML for every page, unique titles, descriptions, canonicals and social cards,
visible breadcrumbs, image sitemap, and JSON-LD for the organisation, services, projects,
articles, FAQs and breadcrumbs.

Every service and industry page opens with a short direct answer. Guides carry comparison
tables. `llms.txt` is generated from the same data as the pages, so it cannot drift.
`robots.txt` names the search and AI crawlers it welcomes. `npm run indexnow` notifies Bing
after a deployment.

`npm run build` fails on broken links or anchors, duplicate titles, descriptions or H1s,
thin or orphan pages, invalid or unresolvable schema, FAQ schema that is not visible on
the page, missing images or social cards, sitemap mismatches, bad redirects, exposed keys,
rating, review or street address claims in schema, missing direct answers, mismatched
phone numbers, and errors in `llms.txt`, the manifest or the IndexNow key.

## Test results

Measured on a local server with production compression and security headers, not on the
live host. Lighthouse used its default mobile and desktop throttling.

| Page | Device | Perf | A11y | Best practice | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| ERP Systems | Mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| Projects | Mobile | 99 | 100 | 100 | 100 | 2.0 s | 0 |
| CRICBOOK | Mobile | 100 | 100 | 100 | 100 | 1.8 s | 0 |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| Projects | Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 |

INP needs real visitors, so it was not measured. Blocking time was 0 ms in every run. With
GA4 configured the site reports INP, LCP and CLS.

Also checked: axe on every page at desktop and phone width, four pages at tablet width,
form validation, WhatsApp hand-off, server submission, dialog, menu, tabs, gallery, slider,
in-app navigation, content without JavaScript, and the enquiry function against a stand-in
mail provider. Only Chrome was used. Real email delivery, Safari, Firefox and physical
phones were not tested.

## Not included

The twelve excluded features in the brief. Testimonials are also absent because none has
been verified.

## Phone layout

Below 640 px the site uses tighter spacing and type, set in `src/styles/tokens.css` and
`tailwind.config.ts`. The digital journey becomes a swipeable row, and long lists become
two-column grids. Some supporting text is hidden on phones where the linked page repeats it.

## Known dependency advisories

`npm audit` lists React Router 6 and Zod 3, plus one moderate item. Their fixes are major
upgrades. The affected features are not used here: no visitor-supplied redirects, no router
hydration data, no collection validation. Plan the move to React Router 7 and Zod 4 as
separate work.
