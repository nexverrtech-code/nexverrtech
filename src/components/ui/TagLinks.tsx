import { NxLink } from './NxLink';

/** A wrapped row of related pages. */
export function TagLinks({ links }: { links: { label: string; to: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {links.map((link) => (
        <li key={link.to}>
          <NxLink
            to={link.to}
            className="nx-fold-sm inline-flex min-h-11 items-center border border-hairline bg-white/75 px-4 py-2 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:border-violet hover:text-violet-deep"
          >
            {link.label}
          </NxLink>
        </li>
      ))}
    </ul>
  );
}
