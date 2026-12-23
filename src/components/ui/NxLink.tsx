import { forwardRef, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { Link, NavLink, useNavigate, type LinkProps, type NavLinkProps } from 'react-router-dom';
import { preloadRoute } from '@/routes/pages';

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/**
 * Navigates inside a View Transition, so pages change with the diagonal unfold
 * defined in animations.css. The next page's code is fetched first; otherwise
 * the transition would reveal a loading state. Browsers without the API, and
 * visitors who prefer reduced motion, get an ordinary navigation.
 */
function useTransitionClick(to: LinkProps['to'], onClick?: LinkProps['onClick']) {
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const doc = document as TransitionDocument;
    if (
      event.defaultPrevented ||
      !isPlainClick(event) ||
      typeof to !== 'string' ||
      to.includes('#') ||
      !doc.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    event.preventDefault();
    void preloadRoute(to).then(() => {
      doc.startViewTransition?.(() => {
        flushSync(() => navigate(to));
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });
  };
}

const warm = (to: LinkProps['to']) => {
  if (typeof to === 'string') void preloadRoute(to);
};

/** Internal link. Use this everywhere instead of the router's own `Link`. */
export const NxLink = forwardRef<HTMLAnchorElement, LinkProps>(function NxLink(
  { to, onClick, ...rest },
  ref,
) {
  return (
    <Link
      ref={ref}
      to={to}
      onClick={useTransitionClick(to, onClick)}
      onPointerEnter={() => warm(to)}
      onFocus={() => warm(to)}
      {...rest}
    />
  );
});

export function NxNavLink({ to, onClick, ...rest }: NavLinkProps) {
  return (
    <NavLink
      to={to}
      onClick={useTransitionClick(to, onClick)}
      onPointerEnter={() => warm(to)}
      onFocus={() => warm(to)}
      {...rest}
    />
  );
}
