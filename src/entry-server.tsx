import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import App, { routerFuture } from './App';
import { matchPage, preloadRoute } from './routes/pages';

export { siteConfig, verificationConfig, contactConfig, enquiryConfig } from './lib/config';
export { indexableRoutes } from './lib/siteRoutes';
export { notFoundSeo } from './lib/routeSeo';
export { projects } from './data/projects';
export { founder, generalFaqs } from './data/company';

/** Module whose chunk the page needs, for `modulepreload`. */
export const pageSource = (path: string) => matchPage(path)?.source;

/** The complete HTML of a route, with every lazy section resolved. */
export async function render(path: string): Promise<string> {
  await preloadRoute(path);

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(Buffer.from(chunk));
        done();
      },
    });
    sink.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')));

    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={path} future={{ v7_relativeSplatPath: routerFuture.v7_relativeSplatPath }}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        // One uninterrupted document: no section arrives as a hidden late chunk.
        progressiveChunkSize: Number.MAX_SAFE_INTEGER,
        onAllReady: () => stream.pipe(sink),
        onShellError: reject,
        onError: reject,
      },
    );
  });
}
