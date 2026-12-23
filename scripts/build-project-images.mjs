/**
 * Responsive project imagery.
 *
 *   npm run images
 *
 * Masters live in `brand/previews/<project-slug>/`:
 *   desktop.webp  the live site's first screen at 1440x900
 *   mobile.webp   the same page on a 390px phone
 *   logo.png      the client's own header lockup, transparent
 *
 * Outputs go to `public/projects/<slug>/` as AVIF and WebP at each width the
 * layout asks for, plus `src/data/generated/logos.json` with the intrinsic logo
 * sizes, so every <img> can reserve its space. Replace a master and re-run.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'brand/previews');
const target = join(root, 'public/projects');

const DESKTOP = [480, 800, 1280, 1800];
const MOBILE = [240, 480];
const LOGO_HEIGHT = 96;

const slugs = (await readdir(source, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const logos = {};

await Promise.all(
  slugs.map(async (slug) => {
    const out = join(target, slug);
    await mkdir(out, { recursive: true });

    for (const [name, widths] of [
      ['desktop', DESKTOP],
      ['mobile', MOBILE],
    ]) {
      for (const width of widths) {
        const image = sharp(join(source, slug, `${name}.webp`)).resize({ width });
        await image.clone().avif({ quality: 52 }).toFile(join(out, `${name}-${width}.avif`));
        await image.clone().webp({ quality: 76 }).toFile(join(out, `${name}-${width}.webp`));
      }
    }

    const logo = await sharp(join(source, slug, 'logo.png'))
      .resize({ height: LOGO_HEIGHT })
      .webp({ quality: 88, alphaQuality: 90 })
      .toFile(join(out, 'logo.webp'));
    logos[slug] = [logo.width, logo.height];
  }),
);

const sorted = Object.fromEntries(Object.entries(logos).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(
  join(root, 'src/data/generated/logos.json'),
  `${JSON.stringify(sorted, null, 2)}\n`,
);
console.log(`Project images rebuilt for ${slugs.length} projects.`);
