import { useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { MarkList } from '@/components/ui/List';
import { TagLinks } from '@/components/ui/TagLinks';
import { FoldArrow } from '@/components/brand/FoldMark';
import { Reveal } from '@/components/effects/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { AnswerPanel } from '@/components/sections/AnswerPanel';
import { FaqSection } from '@/components/sections/FaqSection';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { RelatedLinks } from '@/components/sections/RelatedLinks';
import { StartYourProject } from '@/components/sections/StartYourProject';
import { getServicesByGroup, serviceMap } from '@/data/services';
import { getServiceContent } from '@/data/serviceContent';
import { getIndustriesForService } from '@/data/industries';
import { getProjectsForService } from '@/data/projects';
import { getPostsForService } from '@/data/blog';
import { useInquiry } from '@/context/inquiry';
import { useSeo } from '@/hooks/useSeo';
import { track } from '@/lib/analytics';
import { notFoundSeo, serviceSeo } from '@/lib/routeSeo';

export default function ServiceDetail() {
  const { slug = '' } = useParams();
  const service = serviceMap[slug];
  const content = getServiceContent(slug);
  const { openInquiry } = useInquiry();
  const seo = service ? serviceSeo(service, content) : null;
  useSeo(seo ?? { ...notFoundSeo, path: `/services/${slug}` });

  if (!service || !seo) return <NotFoundContent />;

  const cases = getProjectsForService(slug).slice(0, 2);
  const industries = getIndustriesForService(slug);
  const articles = getPostsForService(slug);
  const siblings = getServicesByGroup(service.group).filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        title={service.title}
        description={content.intro ?? service.description}
        breadcrumbs={seo.breadcrumbs}
        aside={
          <div aria-hidden="true" className="nx-fold hidden aspect-square max-w-sm place-items-center justify-self-end border border-white bg-white/50 lg:grid lg:w-full">
            <Icon name={service.icon} className="h-2/5 w-2/5 text-violet [stroke-width:1.1]" />
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => {
              track('service_cta_click', { service: slug });
              openInquiry(service.title);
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

      <AnswerPanel faq={content.answer} />

      {content.problem && content.solution ? (
        <section className="nx-section" aria-labelledby="problem-heading">
          <Container className="grid gap-7 sm:gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 id="problem-heading" className="text-sub">
                Why businesses ask for it
              </h2>
              <div className="nx-prose mt-5 max-w-prose text-ink-muted">
                {content.problem.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6 lg:mt-24">
              <h2 className="text-sub">How we approach it</h2>
              <div className="nx-prose mt-5 max-w-prose text-ink-muted">
                {content.solution.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section className="nx-tone-lavender nx-section" aria-labelledby="covers-heading">
        <Container className="grid gap-7 sm:gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="covers-heading" className="text-section">
              What it covers
            </h2>
            <p className="mt-4 max-w-prose text-ink-muted">
              The usual ground. What is in and out for you is agreed in writing before we build.
            </p>
            <ul className="mt-5 sm:mt-8 border-t border-[var(--nx-border-strong)]">
              {service.covers.map((item) => (
                <li key={item} className="border-b border-hairline py-4 font-display text-[1.125rem] font-semibold">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          {content.benefits ? (
            <Reveal delay={0.08} className="nx-card p-5 sm:p-10 lg:self-end">
              <h2 className="text-sub">What changes for you</h2>
              <MarkList items={content.benefits} className="mt-6" />
            </Reveal>
          ) : null}
        </Container>
      </section>

      {content.useCases?.length ? (
        <section className="nx-section" aria-labelledby="uses-heading">
          <Container>
            <Reveal>
              <h2 id="uses-heading" className="text-section">
                Where it is used
              </h2>
            </Reveal>
            <ul className="mt-6 sm:mt-10 grid gap-x-10 gap-y-6 sm:gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {content.useCases.map((item) => (
                <Reveal as="li" key={item.title} className="border-t-2 border-violet/30 pt-5">
                  <h3 className="text-[1.1875rem]">{item.title}</h3>
                  <p className="mt-2 text-ink-muted">{item.description}</p>
                </Reveal>
              ))}
            </ul>
            {industries.length > 0 ? (
              <div className="mt-7 sm:mt-12">
                <h3 className="mb-4 text-[1.0625rem]">Industries that often need it</h3>
                <TagLinks links={industries.slice(0, 8).map((item) => ({ label: item.name, to: `/solutions/${item.slug}` }))} />
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      {cases.length > 0 ? (
        <section className="pb-[var(--nx-section)]" aria-labelledby="work-heading">
          <Container>
            <h2 id="work-heading" className="text-section">
              Related work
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

      {content.whoFor ? (
        <section className="nx-tone-powder nx-section" aria-labelledby="who-heading">
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <h2 id="who-heading" className="text-section">
              Is it right for you?
            </h2>
            <MarkList items={content.whoFor} className="text-lead" />
          </Container>
        </section>
      ) : null}

      <ProcessSteps title="From first call to support" />

      <FaqSection faqs={content.faqs ?? []} title={`${service.title}: common questions`} />

      <RelatedLinks
        id="reading"
        title="Read next"
        className="pt-0"
        links={[
          ...articles.slice(0, 2).map((post) => ({ label: post.title, to: `/blog/${post.slug}`, description: post.excerpt })),
          ...siblings.slice(0, 3).map((item) => ({ label: item.title, to: `/services/${item.slug}`, description: item.summary })),
        ]}
      />

      <StartYourProject
        title="Tell us how it works today"
        description="We will tell you what we would build, what we would leave alone, and what it depends on."
        presetService={service.title}
        source={`service-${slug}`}
      />
    </>
  );
}
