import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { ClientLogo } from '@/components/ui/Picture';
import { projects } from '@/data/projects';

/** Ten real logos, each on its own brand's ground, each opening its case page. */
export function ClientWall() {
  return (
    <section aria-labelledby="clients-heading" className="pb-4 pt-6">
      <Container>
        <h2 id="clients-heading" className="max-w-2xl text-sub">
          Ten brands, each with a website you can open and use today
        </h2>
        <ul className="nx-fold mt-5 sm:mt-8 grid grid-cols-2 gap-px overflow-hidden border border-hairline bg-[var(--nx-border)] sm:grid-cols-3 lg:grid-cols-5">
          {projects.map((project) => (
            <li key={project.slug} className="last:max-sm:col-span-1 sm:max-lg:last:col-span-3">
              <NxLink
                to={`/projects/${project.slug}`}
                className="group grid h-[4.75rem] place-items-center px-6 outline-offset-[-6px] sm:h-36"
                style={{ background: project.brand.ground, outlineColor: project.brand.accent }}
              >
                <ClientLogo
                  project={project}
                  className="max-h-8 transition-transform duration-500 ease-smooth group-hover:scale-[1.06] sm:max-h-11"
                />
              </NxLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
