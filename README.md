# NEXVERR TECHNOLOGIES website

Technology That Understands Your Business. Built from Erode, Tamil Nadu.

React 18, TypeScript, Vite, Tailwind, Framer Motion, React Router. Every page is
rendered to complete HTML at build time, then becomes interactive in the browser.

- [Deployment guide](docs/DEPLOYMENT.md)
- [What was built and how it was tested](docs/IMPLEMENTATION.md)
- [SEO and local authority plan](docs/SEO-STRATEGY.md)

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Development server |
| `npm run build` | Type-check, build, render every page, then audit the result |
| `npm run preview` | Serve the build locally |
| `npm run check:site` | Repeat the audit on an existing `dist/` |
| `npm run og` | Regenerate social cards. Run after adding or renaming a page |
| `npm run images` | Regenerate project images from `brand/previews/` |
| `npm run brand` | Regenerate the mark and icons from `brand/logo-master.png` |

The host must run `npm run build`. `vite build` alone produces a site with no page HTML.

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, email, WhatsApp, analytics | Environment variables, see `.env.example` |
| Projects and their credit | `src/data/projects.ts`, `src/data/projectStories.ts` |
| Services and their FAQs | `src/data/services.ts`, `src/data/serviceContent.ts` |
| Industries | `src/data/industries.ts`, `src/data/industryStories.ts` |
| Areas served | `src/data/locations.ts` |
| Articles | `src/data/blog.ts` |
| Milestones, founder, company story | `src/data/company.ts` |
| Co-founders | `src/data/team.ts` |
| Page titles, descriptions, schema | `src/lib/routeSeo.ts`, `src/lib/seo.ts` |
| Social profile links | `socialProfiles` in `src/lib/config.ts` |
| Colours, radius, spacing | `src/styles/tokens.css`, `tailwind.config.ts` |
| Redirects and headers | `public/_redirects`, `public/_headers`, and `vercel.json` |

A new service, industry, location, project or article gets its page, sitemap entry,
schema and internal links from its data entry. Then run `npm run og`.

## Project credit

Each project has a `relationship`: `nexverr` for work carried out by the company, or
`founder` for work from the founder's portfolio. The label, page copy and schema follow
it. Change it to `nexverr` once the company relationship is confirmed.
