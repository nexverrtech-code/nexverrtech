import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { routerFuture } from './App';
import { matchPage, preloadRoute } from './routes/pages';
import './styles/globals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found in index.html');

const app = (
  <StrictMode>
    <BrowserRouter future={routerFuture}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// A host may answer an unknown address with another page's HTML. Only attach to
// markup that was rendered for this page.
const prerendered = container.dataset.page === matchPage(window.location.pathname)?.source;

if (container.firstElementChild && prerendered) {
  // Have the page's code ready, then attach to the HTML.
  void preloadRoute(window.location.pathname).then(() => hydrateRoot(container, app));
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
