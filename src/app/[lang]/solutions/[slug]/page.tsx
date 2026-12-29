import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Assembles from "@/components/Assembles";
import { SolutionCard, StepCard } from "@/components/cards";
import Closing from "@/components/Closing";
import Connection from "@/components/drawings/Connection";
import Glyph from "@/components/drawings/Glyph";
import { Join, LooseCard, Tick } from "@/components/drawings/marks";
import Slider from "@/components/Slider";
import { ArrowLink, Breadcrumb, ButtonLink, SectionHead } from "@/components/ui";
import { getContent } from "@/content";
import { relatedSolutions, solutionSlugs, type SolutionSlug } from "@/content/site";
import { to, toContact } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

/* Every page of this route is built in advance, so its whole content can stand in the page and needs no placeholder. */
export const instant = false;

type Props = PageProps<"/[lang]/solutions/[slug]">;

const isSolution = (slug: string): slug is SolutionSlug => solutionSlugs.some((known) => known === slug);

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getContent();
  return isSolution(slug) ? pageMetadata(lang, `/solutions/${slug}`, t.solutions[slug].name, t.solutions[slug].lead) : {};
}

/** The drawing beside each of the four steps of a project. */
const stepDrawings = [1, 2, 4, 5];

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  if (!isSolution(slug)) notFound();
  const { lang, t } = await getContent();
  const solution = t.solutions[slug];
  const page = t.solutionPage;
  const topic = `solutions/${slug}` as const;
  return (
    <>
      <section className="solution-top">
        <div className="shell">
          <Breadcrumb parent={{ label: t.ui.solutions, path: "/solutions" }} title={solution.name} />
          <div className="solution-intro">
            <div>
              <h1>{solution.name}</h1>
              <p className="lead">{solution.lead}</p>
              <div className="actions">
                <ButtonLink href={toContact(lang, topic)}>{page.cta}</ButtonLink>
              </div>
            </div>
            <Assembles className={slug === "integration" ? "solution-drawing has-connection" : "solution-drawing"}>
              {slug === "integration" ? (
                <Connection words={t.connection} rtl={lang === "ar"} still />
              ) : (
                <Glyph solution={slug} mode="assembles" />
              )}
            </Assembles>
          </div>
        </div>
      </section>

      <section className="tinted costs">
        <div className="shell split">
          <div>
            <h2>{page.costs}</h2>
            <Glyph solution={slug} mode="loose" className="loose-glyph" />
          </div>
          <ul className="line-list">
            {solution.costs.map((cost, i) => (
              <li key={cost}>
                <LooseCard index={i} />
                <span>{cost}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="does">
        <div className="shell split">
          <h2>{page.does}</h2>
          <dl className="two-columns">
            {solution.does.map((row) => (
              <div key={row.title}>
                <dt>{row.title}</dt>
                <dd>{row.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tinted">
        <div className="shell">
          <SectionHead title={page.compare}>
            <p className="fine-print">{page.compareNote}</p>
          </SectionHead>
          <div>
            <div className="compare-head" aria-hidden>
              <span>{page.today}</span>
              <span>{page.after}</span>
            </div>
            {solution.compare.map((row, i) => (
              <div key={row.today} className="compare-row">
                <p>
                  <LooseCard index={i + 2} />
                  <span>
                    <span className="inline-label">{page.today}</span>
                    {row.today}
                    <Join />
                  </span>
                </p>
                <p>
                  <Tick />
                  <span>
                    <span className="inline-label">{page.after}</span>
                    {row.after}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="shell">
          <SectionHead title={page.steps}>
            <ArrowLink href={to(lang, "/services")}>{t.ui.allServices}</ArrowLink>
          </SectionHead>
          <Slider label={page.steps} className="steps-four">
            {page.phases.map((phase, i) => (
              <li key={phase.title}>
                <StepCard step={stepDrawings[i]} number={i + 1} title={phase.title} last={i === 3}>
                  <p>{phase.text}</p>
                  <div className="receive">
                    <p className="small-label">{page.receive}</p>
                    <p>
                      <Tick />
                      <span>{solution.receive[i]}</span>
                    </p>
                  </div>
                </StepCard>
              </li>
            ))}
          </Slider>
        </div>
      </section>

      <section className="tinted">
        <div className="shell split">
          <h2>{page.related}</h2>
          <ul className="solution-list">
            {relatedSolutions[slug].map((related) => (
              <li key={related}>
                <SolutionCard slug={related} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing text={page.ctaText} action={page.cta} topic={topic} raised />
    </>
  );
}
