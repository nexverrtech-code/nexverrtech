import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { routerFuture } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { reloadOnce } from './lib/recover';
import { matchPage } from './routes/pages';
import './styles/globals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found in index.html');

const app = (
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter future={routerFuture}>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);

// A host may answer an unknown address with another page's HTML. Only attach to
// markup that was rendered for this page.
const page = matchPage(window.location.pathname);
const prerendered = container.dataset.page === page?.source;

if (container.firstElementChild && page && prerendered) {
  // Have the page's code ready, then attach to the HTML. If it cannot be fetched
  // even after a reload, the static page stays: every word and link still works.
  page.load().then(
    () => hydrateRoot(container, app),
    () => reloadOnce(),
  );
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
