import { useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { MarkList } from '@/components/ui/List';
import { NxLink } from '@/components/ui/NxLink';
import { FaqSection } from '@/components/sections/FaqSection';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { PageHero } from '@/components/sections/PageHero';
import { RelatedLinks } from '@/components/sections/RelatedLinks';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { getBlogPostBySlug, sortedBlogPosts, type BlogSection } from '@/data/blog';
import { industryMap } from '@/data/industries';
import { serviceMap } from '@/data/services';
import { useSeo } from '@/hooks/useSeo';
import { siteConfig } from '@/lib/config';
import { blogPostSeo, notFoundSeo } from '@/lib/routeSeo';
import { formatDate } from '@/lib/utils';

/** Scrolls sideways inside its own frame on a phone, never the page. */
function ComparisonTable({ table }: { table: NonNullable<BlogSection['table']> }) {
  return (
    <div tabIndex={0} role="region" aria-label={table.caption} className="nx-scroll-x mt-6 border-t border-[var(--nx-border-strong)]">
      <table className="w-full min-w-[34rem] border-collapse text-left text-base">
        <caption className="sr-only">{table.caption}</caption>
        <thead>
          <tr className="border-b border-[var(--nx-border-strong)] font-display">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="py-3 pr-5 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-hairline align-top">
              <th scope="row" className="py-3 pr-5 font-medium">
                {name}
              </th>
              {cells.map((cell, index) => (
                <td key={index} className="py-3 pr-5 text-ink-muted">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const anchor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function BlogPost() {
  const { slug = '' } = useParams();
  const post = getBlogPostBySlug(slug);
  const seo = post ? blogPostSeo(post) : null;
  useSeo(seo ?? { ...notFoundSeo, path: `/blog/${slug}` });

  if (!post || !seo) return <NotFoundContent />;

  const related = [
    ...post.relatedServices.map((key) => serviceMap[key]).filter(Boolean).map((item) => ({ label: item.title, to: `/services/${item.slug}` })),
    ...(post.relatedSolutions ?? []).map((key) => industryMap[key]).filter(Boolean).map((item) => ({ label: item.name, to: `/solutions/${item.slug}` })),
  ];

  return (
    <>
      <article>
        <PageHero title={post.title} description={post.excerpt} breadcrumbs={seo.breadcrumbs}>
          <p className="text-ink-muted">
            By {siteConfig.name}. {post.category}, <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, {post.readingMinutes} minute read
            {post.updatedAt ? (
              <>
                . Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </>
            ) : null}
          </p>
        </PageHero>

        <Container className="grid gap-7 sm:gap-12 pb-16 lg:grid-cols-[1fr_17rem] lg:gap-20">
          <div className="min-w-0 max-w-prose">
            {post.takeaways?.length ? (
              <section className="nx-fold mb-8 sm:mb-12 bg-lavender p-5 sm:p-9" aria-labelledby="short-heading">
                <h2 id="short-heading" className="text-sub">
                  The short version
                </h2>
                <MarkList items={post.takeaways} className="mt-5" />
              </section>
            ) : null}

            <div className="nx-prose text-lead">
              {post.intro.map((text) => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>

            {post.sections.map((section) => (
              <section key={section.heading} id={anchor(section.heading)} className="mt-8 sm:mt-14">
                <h2 className="text-[clamp(1.5rem,1.25rem+1.2vw,2.125rem)] leading-tight">{section.heading}</h2>
                <div className="nx-prose mt-5 text-[1.125rem] leading-[1.75] text-ink-muted">
                  {section.paragraphs?.map((text) => (
                    <p key={text.slice(0, 40)}>{text}</p>
                  ))}
                </div>
                {section.table ? <ComparisonTable table={section.table} /> : null}
                {section.bullets ? <MarkList items={section.bullets} className="mt-5 text-[1.125rem] text-ink-muted" /> : null}
              </section>
            ))}
          </div>

          <aside className="flex flex-col gap-6 sm:gap-10 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto">
            <nav aria-label="On this page" className="max-lg:hidden">
              <h2 className="text-[1.0625rem]">On this page</h2>
              <ul className="mt-3 flex flex-col">
                {post.sections.map((section) => (
                  <li key={section.heading}>
                    <a href={`#${anchor(section.heading)}`} className="block py-1.5 text-base leading-snug text-ink-muted transition-colors hover:text-violet-deep">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="text-[1.0625rem]">Related pages</h2>
              <ul className="mt-3 flex flex-col">
                {related.map((item) => (
                  <li key={item.to}>
                    <NxLink to={item.to} className="nx-link inline-block py-1.5">
                      {item.label}
                    </NxLink>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </article>

      <FaqSection faqs={post.faqs ?? []} title="Questions this raises" />
      <RelatedLinks
        id="more"
        title="More insights"
        className="pt-0"
        links={sortedBlogPosts.filter((item) => item.slug !== slug).slice(0, 2).map((item) => ({ label: item.title, to: `/blog/${item.slug}`, description: item.excerpt }))}
      />
      <StartYourProject source={`blog-${slug}`} />
    </>
  );
}
