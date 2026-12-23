import { Suspense, lazy, useState } from 'react';
import { Menu } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { NxNavLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { useInquiry } from '@/context/inquiry';
import { primaryNav } from '@/data/navigation';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Fetched when someone opens it; wide screens never need it. */
const MobileMenu = lazy(() => import('./MobileMenu'));

/** A floating glass bar that stays with the reader. */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const { openInquiry } = useInquiry();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-violet focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="nx-glass nx-fold-sm pointer-events-auto mx-auto flex h-16 max-w-[78rem] items-center justify-between gap-4 pl-3 pr-2.5 sm:pl-5">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {primaryNav.map((link) => (
                <li key={link.to}>
                  <NxNavLink
                    to={link.to}
                    className={({ isActive }) =>
                      cn(
                        'relative inline-flex h-11 items-center px-3.5 text-[0.9688rem] font-medium transition-colors duration-300 after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-violet after:transition-transform after:duration-500 after:ease-smooth hover:text-violet-deep',
                        isActive ? 'text-ink after:scale-x-100' : 'text-ink-muted after:scale-x-0',
                      )
                    }
                  >
                    {link.label}
                  </NxNavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                track('start_project_click', { source: 'navbar' });
                openInquiry();
              }}
            >
              Start a project
              <FoldArrow />
            </Button>
            <button
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => {
                setEverOpened(true);
                setMenuOpen(true);
              }}
              className="nx-fold-sm grid h-11 w-11 place-items-center border border-hairline bg-white/80 text-ink transition-colors hover:border-violet lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {everOpened ? (
        <Suspense fallback={null}>
          <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </Suspense>
      ) : null}
    </>
  );
}
