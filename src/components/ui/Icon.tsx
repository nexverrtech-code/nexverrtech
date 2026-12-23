import { iconRegistry, type IconName } from '@/data/icons';

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Glyph = iconRegistry[name];
  return <Glyph className={className} aria-hidden="true" />;
}
