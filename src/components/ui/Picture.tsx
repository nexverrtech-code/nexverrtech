import type { Project } from '@/data/projects';
import logos from '@/data/generated/logos.json';
import { cn } from '@/lib/utils';

const base = (slug: string) => `/projects/${slug}`;
const set = (slug: string, name: string, widths: number[], ext: string) =>
  widths.map((width) => `${base(slug)}/${name}-${width}.${ext} ${width}w`).join(', ');

interface ScreenProps {
  slug: string;
  client: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  alt?: string;
}

function Screen({
  slug,
  alt,
  name,
  widths,
  width,
  height,
  sizes,
  priority,
  className,
}: Omit<ScreenProps, 'client'> & {
  name: string;
  widths: number[];
  width: number;
  height: number;
}) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set(slug, name, widths, 'avif')} sizes={sizes} />
      <img
        src={`${base(slug)}/${name}-${widths[1]}.webp`}
        srcSet={set(slug, name, widths, 'webp')}
        sizes={sizes}
        alt={alt ?? ''}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...({ fetchpriority: priority ? 'high' : undefined } as Record<string, string | undefined>)}
        className={cn('block h-auto w-full', className)}
      />
    </picture>
  );
}

/** The live site's first screen on a desktop. */
export function DesktopScreen({ client, alt, ...props }: ScreenProps) {
  return (
    <Screen
      {...props}
      alt={alt ?? `${client} website, desktop home page`}
      name="desktop"
      widths={[480, 800, 1280, 1800]}
      width={1440}
      height={900}
    />
  );
}

/** The same site on a phone. */
export function MobileScreen({ client, alt, ...props }: ScreenProps) {
  return (
    <Screen
      {...props}
      alt={alt ?? `${client} website, mobile home page`}
      name="mobile"
      widths={[240, 480]}
      width={390}
      height={844}
    />
  );
}

/** The client's own lockup, always on the client's own ground colour. */
export function ClientLogo({ project, className }: { project: Project; className?: string }) {
  const [width, height] = (logos as unknown as Record<string, [number, number]>)[project.slug];
  return (
    <img
      src={`${base(project.slug)}/logo.webp`}
      alt={`${project.client} logo`}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn('h-auto max-h-12 w-auto max-w-full object-contain', className)}
    />
  );
}
