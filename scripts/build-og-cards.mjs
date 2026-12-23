/**
 * Social preview cards, one per page: `npm run og`.
 *
 * Titles come from the `card` field in src/lib/routeSeo.ts. Run it after adding
 * a page or changing a card; `npm run build` fails if a card is missing.
 */
import { mkdir, readFile, readdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';
import { createServer } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/og');
const font = (pkg, weight) =>
  readFile(join(root, `node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff`));

const vite = await createServer({
  root,
  mode: 'production',
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { indexableRoutes } = await vite.ssrLoadModule('/src/lib/siteRoutes.ts');
const { projectMap } = await vite.ssrLoadModule('/src/data/projects.ts');
const routes = indexableRoutes();
await vite.close();

const [bold, semibold, body] = await Promise.all([
  font('plus-jakarta-sans', 800),
  font('plus-jakarta-sans', 600),
  font('inter', 500),
]);
const fonts = [
  { name: 'Jakarta', data: bold, weight: 800 },
  { name: 'Jakarta', data: semibold, weight: 600 },
  { name: 'Inter', data: body, weight: 500 },
];
const uri = async (file, type) => `data:image/${type};base64,${(await readFile(file)).toString('base64')}`;
const mark = await uri(join(root, 'public/brand/nexverr-mark.png'), 'png');

const el = (style, children, type = 'div', props = {}) => ({
  type,
  props: { style: { display: 'flex', ...style }, children, ...props },
});

const brand = (colour) =>
  el({ alignItems: 'center', gap: 16 }, [
    el({ width: 56, height: 56 }, undefined, 'img', { src: mark, width: 56, height: 56 }),
    el({ fontFamily: 'Jakarta', fontWeight: 800, fontSize: 26, letterSpacing: 3, color: colour }, 'NEXVERR TECHNOLOGIES'),
  ]);

async function design({ label, title, project }) {
  if (project) {
    const { brand: colours, industry } = projectMap[project];
    const shot = await sharp(join(root, `brand/previews/${project}/desktop.webp`)).resize({ width: 1000 }).png().toBuffer();
    return el({ width: 1200, height: 630, background: colours.ground, color: colours.ink, padding: 64, position: 'relative' }, [
      el({ flexDirection: 'column', justifyContent: 'space-between', width: 430 }, [
        brand(colours.ink),
        el({ flexDirection: 'column', gap: 18 }, [
          el({ fontFamily: 'Jakarta', fontWeight: 800, fontSize: title.length > 22 ? 48 : 60, lineHeight: 1.1, letterSpacing: -1.5 }, title),
          el({ fontFamily: 'Inter', fontSize: 25, lineHeight: 1.4 }, industry),
        ]),
      ]),
      el(
        { position: 'absolute', left: 540, top: 90, width: 800, height: 500, borderRadius: 18, border: '1px solid rgba(128,128,128,0.4)' },
        undefined,
        'img',
        { src: `data:image/png;base64,${shot.toString('base64')}`, width: 800, height: 500 },
      ),
    ]);
  }

  const size = title.length > 62 ? 56 : title.length > 40 ? 66 : 82;
  return el(
    {
      width: 1200,
      height: 630,
      padding: 72,
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: '#20213D',
      backgroundColor: '#FAFAFF',
      backgroundImage: 'linear-gradient(118deg, #E3F1FF 0%, #EEE9FF 42%, #FFE8F1 74%, #DDF7EF 100%)',
      position: 'relative',
    },
    [
      el({ position: 'absolute', right: -40, bottom: -70 }, [
        {
          type: 'svg',
          props: {
            width: 620,
            height: 542,
            viewBox: '0 0 128 112',
            fill: 'none',
            children: [
              {
                type: 'path',
                props: {
                  d: 'M18 98 V38 C18 14 40 12 50 26 L74 82 C82 100 102 96 102 74 V20 M88 33 L102 18 L116 33',
                  stroke: '#6546D7',
                  strokeOpacity: 0.16,
                  strokeWidth: 9,
                  strokeLinecap: 'round',
                  strokeLinejoin: 'round',
                },
              },
            ],
          },
        },
      ]),
      brand('#20213D'),
      el({ flexDirection: 'column', gap: 22, maxWidth: 940 }, [
        el({ fontFamily: 'Inter', fontSize: 28, color: '#4F33B8' }, label),
        el({ fontFamily: 'Jakarta', fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -2 }, title),
      ]),
    ],
  );
}

await mkdir(out, { recursive: true });
const wanted = new Set(routes.map((route) => route.image.replace('/og/', '')));
for (const file of await readdir(out)) if (!wanted.has(file)) await rm(join(out, file));

await Promise.all(
  routes.map(async (route) => {
    const svg = await satori(await design(route.card), { width: 1200, height: 630, fonts });
    const png = new Resvg(svg).render().asPng();
    await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(join(root, 'public', route.image));
  }),
);
console.log(`${routes.length} social cards written to public/og`);
