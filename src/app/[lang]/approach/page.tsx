import type { Metadata } from "next";
import Assembles from "@/components/Assembles";
import Closing from "@/components/Closing";
import { Join, Tick } from "@/components/drawings/marks";
import StepDrawing from "@/components/drawings/StepDrawing";
import HashLink from "@/components/HashLink";
import { LinkName, StepNumber } from "@/components/ui";
import { getContent } from "@/content";
import { serviceGroups, stepsByPhase } from "@/content/site";
import { to } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/approach", t.ui.approach, t.approach.lead);
}

export default async function ApproachPage() {
  const { lang, t } = await getContent();
  const { approach } = t;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{approach.title}</h1>
          <p className="lead">{approach.lead}</p>
        </div>
      </section>

      <section className="approach-steps">
        <div className="shell">
          {stepsByPhase.map((steps, phase) => (
            <div key={t.phases[phase]} className="approach-group">
              <div className="approach-phase">
                <p className="phase">{t.phases[phase]}</p>
                <ul>
                  {serviceGroups[phase].map((slug) => (
                    <li key={slug}>
                      <HashLink href={to(lang, `/services#${slug}`)}>
                        <LinkName>{t.services[slug].name}</LinkName>
                      </HashLink>
                    </li>
                  ))}
                </ul>
              </div>
              <ol start={steps[0] + 1}>
                {steps.map((i) => (
                  <Assembles as="li" key={i}>
                    {i < 5 && <Join down />}
                    <StepDrawing step={i} rtl={lang === "ar"} />
                    <div className="approach-body">
                      <h2>
                        <StepNumber>{i + 1}</StepNumber>
                        {approach.steps[i].title}
                      </h2>
                      <div className="approach-text">
                        <p>{approach.steps[i].text}</p>
                        <div className="receive">
                          <p className="small-label">{approach.receive}</p>
                          <p>
                            <Tick />
                            <span>{approach.steps[i].receive}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </Assembles>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="tinted">
        <div className="shell split">
          <h2>{approach.needs.title}</h2>
          <ul className="line-list">
            {approach.needs.rows.map((row) => (
              <li key={row}>
                <Tick />
                <span>{row}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing text={approach.ctaText} action={approach.cta} raised />
    </>
  );
}
