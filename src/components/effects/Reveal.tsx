import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Seconds before the transition starts, for staggering a list. */
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article' | 'figure';
}

let observer: IntersectionObserver | undefined;

function observe(node: HTMLElement) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reveal', 'in');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  observer.observe(node);
}

/**
 * Scroll entrance shared by every section.
 *
 * The HTML arrives fully visible. Only elements still well below the fold are
 * hidden after hydration, then revealed once by a single shared observer. That
 * keeps the page readable without JavaScript and never delays the first paint.
 */
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 1.05) return;

    node.setAttribute('data-reveal', 'wait');
    observe(node);
    return () => observer?.unobserve(node);
  }, []);

  return createElement(
    as,
    {
      ref,
      className,
      style: delay ? ({ '--reveal-delay': `${delay}s` } as CSSProperties) : undefined,
    },
    children,
  );
}
