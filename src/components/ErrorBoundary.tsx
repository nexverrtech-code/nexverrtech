import { Component, type ReactNode } from 'react';
import { contactConfig } from '@/lib/config';
import { isMissingFile, reloadOnce } from '@/lib/recover';

/** The last line of defence: a visitor never sees an empty page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (isMissingFile(error)) reloadOnce();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="grid min-h-screen place-content-center gap-5 px-6 text-center">
        <h1 className="text-sub">This page did not load fully</h1>
        <p className="text-ink-muted">Please reload it. If that does not help, we are still easy to reach.</p>
        <p className="flex flex-wrap justify-center gap-6">
          <button type="button" className="nx-link" onClick={() => window.location.reload()}>
            Reload the page
          </button>
          {contactConfig.isWhatsAppConfigured ? (
            <a className="nx-link" href={`https://wa.me/${contactConfig.whatsappNumber}`}>
              Message us on WhatsApp
            </a>
          ) : null}
        </p>
      </main>
    );
  }
}
