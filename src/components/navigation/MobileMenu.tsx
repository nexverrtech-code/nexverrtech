import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Logo } from '@/components/ui/Logo';
import { NxLink, NxNavLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { useInquiry } from '@/context/inquiry';
import { mobileNav, mobileSecondaryNav } from '@/data/navigation';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { openInquiry } = useInquiry();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label="Site menu"
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-pearl p-0 lg:hidden"
    >
      <div className="nx-aurora flex min-h-full flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="flex h-[5.5rem] shrink-0 items-center justify-between">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="nx-fold-sm grid h-11 w-11 place-items-center border border-hairline bg-white/80 text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 pt-2">
          <ul>
            {mobileNav.map((link) => (
              <li key={link.to} className="border-b border-hairline">
                <NxNavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center justify-between py-3.5 font-display text-[1.625rem] font-bold tracking-tight',
                      isActive ? 'text-violet-deep' : 'text-ink',
                    )
                  }
                >
                  {link.label}
                  <FoldArrow className="text-violet" />
                </NxNavLink>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {mobileSecondaryNav.map((link) => (
              <li key={link.to}>
                <NxLink to={link.to} onClick={onClose} className="inline-flex min-h-11 items-center font-medium text-ink-muted">
                  {link.label}
                </NxLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          fullWidth
          size="lg"
          className="mt-8"
          onClick={() => {
            track('start_project_click', { source: 'mobile-menu' });
            onClose();
            openInquiry();
          }}
        >
          Start a project
          <FoldArrow />
        </Button>
      </div>
    </Dialog>
  );
}
