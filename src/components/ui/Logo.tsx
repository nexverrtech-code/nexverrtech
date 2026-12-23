import { NxLink } from './NxLink';
import { cn } from '@/lib/utils';
import { brandAssets } from '@/components/brand/brandAssets';

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

/** The lockup: the original mark beside NEXVERR over TECHNOLOGIES. */
export function Logo({ className, onClick }: LogoProps) {
  return (
    <NxLink
      to="/"
      onClick={onClick}
      className={cn('flex items-center gap-2.5 text-ink', className)}
    >
      <img src={brandAssets.symbol} alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col font-display leading-none">
        <span className="text-[1.125rem] font-extrabold tracking-[0.1em]">NEXVERR </span>
        <span className="mt-1 text-[0.5938rem] font-bold tracking-[0.268em] text-ink-muted">
          TECHNOLOGIES
        </span>
        <span className="sr-only"> home</span>
      </span>
    </NxLink>
  );
}
