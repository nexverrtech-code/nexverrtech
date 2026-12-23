import { useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';
import { MarkList } from '@/components/ui/List';
import { FoldArrow } from '@/components/brand/FoldMark';
import { IndustryMotif } from '@/components/industries/IndustryMotif';
import { industryIdentity } from '@/components/industries/identity';
import { Reveal } from '@/components/effects/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { AnswerPanel } from '@/components/sections/AnswerPanel';
import { FaqSection } from '@/components/sections/FaqSection';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { PageHero } from '@/components/sections/PageHero';
import { RelatedLinks } from '@/components/sections/RelatedLinks';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { getIndustryBySlug } from '@/data/industries';
import { industryStories } from '@/data/industryStories';
import { getProjectsForIndustry } from '@/data/projects';
import { serviceMap } from '@/data/services';
import { getPostsForSolution } from '@/data/blog';
import { useInquiry } from '@/context/inquiry';
import { useSeo } from '@/hooks/useSeo';
import { track } from '@/lib/analytics';
import { notFoundSeo, solutionSeo } from '@/lib/routeSeo';

export default function SolutionDetail() {
  const { slug = '' } = useParams();
  const industry = getIndustryBySlug(slug);
  const { openInquiry } = useInquiry();
  const seo = industry ? solutionSeo(industry) : null;
  useSeo(seo ?? { ...notFoundSeo, path: `/solutions/${slug}` });

  if (!industry || !seo) return <NotFoundContent />;

  const story = industryStories[slug];
  const { ground, line } = industryIdentity[slug];
  const cases = getProjectsForIndustry(slug).slice(0, 2);
  const posts = getPostsForSolution(slug);

  return (
    <>
      <PageHero
        title={industry.headline}
        description={industry.intro}
        breadcrumbs={seo.breadcrumbs}
        aside={
          <div className="nx-fold grid aspect-[4/3] w-full place-items-center p-10 max-lg:max-w-md" style={{ background: ground, boxShadow: 'inset 0 0 0 1px #fff' }}>
            <IndustryMotif slug={slug} className="h-auto w-4/5" />
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => {
              track('start_project_click', { source: `solution-${slug}` });
              openInquiry();
            }}
          >
            Discuss your project
            <FoldArrow />
          </Button>
          <ButtonLink to="/projects" size="lg" variant="secondary">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <div className="pb-[var(--nx-section)]">
        <AnswerPanel faq={industry.answer} />
      </div>

      <section style={{ background: ground }} className="nx-section" aria-labelledby="day-heading">
        <Container>
          <Reveal className="max-w-4xl">
            <p className="font-display text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] font-semibold leading-[1.18] tracking-tight" style={{ color: line }}>
              {story.moment}
            </p>
          </Reveal>
          <h2 id="day-heading" className="mt-9 sm:mt-16 text-sub">
            What usually goes wrong
          </h2>
          <dl className="mt-5 sm:mt-8 grid gap-x-12 gap-y-6 sm:gap-y-9 sm:grid-cols-2">
            {industry.challenges.map((item) => (
              <Reveal key={item.title} className="border-t-2 border-ink/15 pt-5">
                <dt className="font-display text-[1.1875rem] font-semibold">{item.title}</dt>
                <dd className="mt-2 text-ink-muted">{item.description}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="nx-section" aria-labelledby="approach-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="approach-heading" className="text-section">
              How we would build it
            </h2>
            <div className="nx-prose mt-6 max-w-prose text-lead text-ink-muted">
              {industry.approach.map((text) => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="nx-card self-end p-5 sm:p-10">
            <h3 className="text-sub">What the system should do</h3>
            <MarkList items={industry.capabilities} className="mt-6" />
          </Reveal>
        </Container>
      </section>

      {cases.length > 0 ? (
        <section className="pb-[var(--nx-section)]" aria-labelledby="work-heading">
          <Container>
            <h2 id="work-heading" className="text-section">
              Work in this field
            </h2>
            <div className="mt-6 sm:mt-10 grid items-start gap-6 md:grid-cols-2">
              {cases.map((project) => (
                <Reveal key={project.slug} className={cases.length === 1 ? 'md:col-span-2' : undefined}>
                  <ProjectCard project={project} wide={cases.length === 1} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <RelatedLinks
        id="services"
        title="Services that fit"
        description="Most projects in this field combine two or three of these."
        className="nx-tone-lavender py-[var(--nx-section)]"
        links={industry.services
          .map((key) => serviceMap[key])
          .filter(Boolean)
          .map((service) => ({ label: service.title, to: `/services/${service.slug}`, description: service.summary }))}
      />

      <FaqSection faqs={industry.faqs} title={`${industry.name}: common questions`} />

      <RelatedLinks
        id="reading"
        title="Read next"
        className="pt-0"
        links={posts.map((post) => ({ label: post.title, to: `/blog/${post.slug}`, description: post.excerpt }))}
      />

      <StartYourProject
        title="Show us how your day runs"
        description="A register, a spreadsheet or a photo of the whiteboard is a good place to begin."
        source={`solution-${slug}`}
      />
    </>
  );
}
