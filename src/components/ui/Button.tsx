import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { NxLink } from './NxLink';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'light' | 'whatsapp';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group nx-fold-sm relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-semibold transition-[background-color,border-color,color,transform] duration-300 ease-smooth active:translate-y-px disabled:pointer-events-none disabled:opacity-55';

const variants: Record<Variant, string> = {
  primary: 'bg-violet text-white hover:bg-violet-deep',
  secondary:
    'border border-[var(--nx-border-strong)] bg-white/70 text-ink hover:border-violet hover:text-violet-deep',
  light: 'bg-white text-ink hover:bg-lavender',
  whatsapp: 'bg-[#12703a] text-white hover:bg-[#0d5a2e]',
};

const sizes: Record<Size, string> = {
  sm: 'h-11 px-4 text-[0.9375rem]',
  md: 'h-12 px-5 text-base',
  lg: 'h-12 px-6 sm:h-14 sm:px-7 text-[1.0625rem]',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, fullWidth, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...rest}
    >
      {children}
    </button>
  );
});

interface ButtonLinkProps extends CommonProps {
  to: string;
  /** External links render as an anchor with the right rel attributes. */
  external?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}

export function ButtonLink({
  to,
  external,
  variant = 'primary',
  size = 'md',
  className,
  children,
  fullWidth,
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className);

  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <NxLink to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </NxLink>
  );
}
