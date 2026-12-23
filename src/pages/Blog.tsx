import { Container } from '@/components/ui/Container';
import { NxLink } from '@/components/ui/NxLink';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { sortedBlogPosts } from '@/data/blog';
import { useSeo } from '@/hooks/useSeo';
import { blogSeo } from '@/lib/routeSeo';
import { formatDate } from '@/lib/utils';

const seo = blogSeo(sortedBlogPosts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })));

export default function Blog() {
  useSeo(seo);

  return (
    <>
      <PageHero
        title="Straight answers before you buy software"
        description="Short, practical pieces on the decisions businesses actually face. They should be useful whether or not you ever work with us."
        breadcrumbs={seo.breadcrumbs}
      />
      <section className="pb-[var(--nx-section)]" aria-label="Articles">
        <Container>
          <ul className="border-t border-[var(--nx-border-strong)]">
            {sortedBlogPosts.map((post) => (
              <Reveal as="li" key={post.slug} className="border-b border-[var(--nx-border-strong)]">
                <article>
                  <NxLink to={`/blog/${post.slug}`} className="group grid gap-x-12 gap-y-3 py-6 sm:py-9 lg:grid-cols-[13rem_1fr_auto]">
                    <span className="text-ink-muted">
                      <span className="block font-medium text-ink">{post.category}</span>
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                      <span className="block">{post.readingMinutes} minute read</span>
                    </span>
                    <span>
                      <h2 className="text-[clamp(1.375rem,1.15rem+1vw,1.875rem)] leading-snug transition-colors group-hover:text-violet-deep">{post.title}</h2>
                      <span className="mt-2 block max-w-prose text-ink-muted">{post.excerpt}</span>
                    </span>
                    <FoldArrow className="mt-2 h-5 w-5 text-violet max-lg:hidden" />
                  </NxLink>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <StartYourProject source="blog" />
    </>
  );
}
