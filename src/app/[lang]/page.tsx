import Link from "next/link";
import type { Metadata } from "next";
import { Fragment } from "react";
import { IndustryGrid, ServiceMoments, SolutionCard, StepCard } from "@/components/cards";
import Closing from "@/components/Closing";
import Connection from "@/components/drawings/Connection";
import HeroCards from "@/components/drawings/HeroCards";
import { LooseCard, Tick } from "@/components/drawings/marks";
import HeroArt from "@/components/HeroArt";
import { RoundArrow } from "@/components/icons";
import Slider from "@/components/Slider";
import { ArrowLink, ButtonLink, Questions, SectionHead, ToolNames } from "@/components/ui";
import { getContent } from "@/content";
import { situationSolutions, solutionGroups, stepsByPhase, toolkit } from "@/content/site";
import { to, toContact } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "", null, t.home.lead);
}

export default async function HomePage() {
  const { lang, t } = await getContent();
  const { home } = t;
  const rtl = lang === "ar";
  return (
    <>
      <section className="hero">
        <div className="shell">
          <div className="hero-text">
            <h1>
              {home.title.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && " "}
                  <span>{line}</span>
                </Fragment>
              ))}
            </h1>
            <p className="lead">{home.lead}</p>
            <div className="actions">
              <ButtonLink href={toContact(lang)}>{t.ui.ctaLong}</ButtonLink>
              <ArrowLink href={to(lang, "/approach")}>{home.explore}</ArrowLink>
            </div>
          </div>
        </div>
        <HeroArt>
          <HeroCards names={t.cards.names} alt={t.cards.alt} rtl={rtl} />
        </HeroArt>
      </section>

      <section className="tinted">
        <div className="shell">
          <SectionHead title={home.situations.title}>
            <p className="lead">{home.situations.text}</p>
          </SectionHead>
          <ul className="situations">
            {home.situations.rows.map((row, i) => (
              <li key={row.title}>
                <Link href={to(lang, `/solutions/${situationSolutions[i]}`)}>
                  <LooseCard index={i} />
                  <strong>{row.title}</strong>
                  <span className="situation-text">{row.text}</span>
                  <span className="situation-solution">
                    <span>{t.solutions[situationSolutions[i]].name}</span>
                    <RoundArrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="shell">
          <SectionHead title={home.solutions.title}>
            <ArrowLink href={to(lang, "/solutions")}>{home.solutions.all}</ArrowLink>
          </SectionHead>
          <p className="section-intro">{home.solutions.text}</p>
          {solutionGroups.map((slugs, i) => (
            <div key={t.solutionGroups[i].title} className="solution-group">
              <div>
                <h3>{t.solutionGroups[i].title}</h3>
                <p>{t.solutionGroups[i].text}</p>
              </div>
              <ul className={slugs.length === 3 ? "solution-list is-three" : "solution-list"}>
                {slugs.map((slug) => (
                  <li key={slug}>
                    <SolutionCard slug={slug} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="tinted">
        <div className="shell">
          <SectionHead title={home.services.title}>
            <ArrowLink href={to(lang, "/services")}>{home.services.all}</ArrowLink>
          </SectionHead>
          <p className="section-intro">{home.services.text}</p>
          <ServiceMoments />
        </div>
      </section>

      <section className="home-industries">
        <div className="shell">
          <SectionHead title={home.industries.title}>
            <p className="lead">{home.industries.text}</p>
          </SectionHead>
          <IndustryGrid />
        </div>
      </section>

      <section className="tinted how">
        <div className="shell">
          <SectionHead title={home.steps.title}>
            <ArrowLink href={to(lang, "/approach")}>{home.steps.link}</ArrowLink>
          </SectionHead>
          <Slider label={home.steps.title} className="steps-six">
            {home.steps.rows.map((row, i) => {
              const phase = stepsByPhase.findIndex((steps) => steps[0] === i);
              return (
                <li key={row.title}>
                  {phase >= 0 && <p className="phase">{t.phases[phase]}</p>}
                  <StepCard step={i} number={i + 1} title={row.title} last={i === 5}>
                    <p>{row.text}</p>
                  </StepCard>
                </li>
              );
            })}
          </Slider>
        </div>
      </section>

      <section className="toolbox">
        <div className="shell">
          <div>
            <h2>{home.tools.title}</h2>
            <p className="lead mt-4">{home.tools.text}</p>
          </div>
          <Connection words={t.connection} rtl={rtl} />
          <div>
            <dl className="tool-list">
              {home.tools.uses.map((use, i) => (
                <div key={use}>
                  <dt>{use}</dt>
                  <dd>
                    <ToolNames names={toolkit[i]} rtl={rtl} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="fine-print">{home.tools.note}</p>
          </div>
        </div>
      </section>

      <section className="tinted reasons">
        <div className="shell">
          <h2>{home.reasons.title}</h2>
          <div className="reason-cards">
            {home.reasons.rows.map((row, i) => (
              <div key={row.title} className={`reason-${i + 1}`}>
                <Tick />
                <h3>{row.title}</h3>
                <p>{row.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="shell split">
          <h2>{home.faq.title}</h2>
          <Questions rows={home.faq.rows} />
        </div>
      </section>

      <Closing />
    </>
  );
}
