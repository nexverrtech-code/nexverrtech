import { MessageCircle } from 'lucide-react';
import { createWhatsAppDirectUrl } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';

/**
 * The site's only floating action. Hidden entirely until a WhatsApp number is
 * configured, so it can never open an empty chat.
 */
export function FloatingWhatsApp() {
  const url = createWhatsAppDirectUrl();
  if (!url) return null;

  return (
    <aside aria-label="Quick contact">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NEXVERR on WhatsApp"
        onClick={() => track('whatsapp_click', { source: 'floating-button' })}
        className="nx-fold-sm fixed bottom-4 right-3 z-40 grid h-12 w-12 place-items-center bg-[#12703a] text-white shadow-[0_12px_30px_-14px_rgb(18_112_58/0.8)] transition-colors duration-300 hover:bg-[#0d5a2e] sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </aside>
  );
}
