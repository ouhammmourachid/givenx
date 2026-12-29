import type { Metadata } from "next";
import { StepCard } from "@/components/cards";
import Closing from "@/components/Closing";
import { Join, Tick } from "@/components/drawings/marks";
import { Fold, FoldButton } from "@/components/Fold";
import { DownArrow } from "@/components/icons";
import JumpButton from "@/components/JumpButton";
import ReadinessCheck from "@/components/ReadinessCheck";
import Slider from "@/components/Slider";
import { Questions, SectionHead } from "@/components/ui";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/funding", t.ui.funding, t.funding.lead);
}

export default async function FundingPage() {
  const { t } = await getContent();
  const { funding } = t;
  const { payment, programmes, cover, example, steps, check, institution, givenx, faq } = funding;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{funding.title}</h1>
          <p className="lead">{funding.lead}</p>
          <p className="fine-print updated">{funding.updated}</p>
          <nav className="on-this-page" aria-label={funding.onThisPage}>
            <p>{funding.onThisPage}</p>
            <ul>
              {(["programmes", "cover", "example", "steps", "questions"] as const).map((section) => (
                <li key={section}>
                  <JumpButton target={section}>
                    {funding.sections[section]}
                    <DownArrow />
                  </JumpButton>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="tinted payment-section">
        <div className="shell">
          <figure className="payment">
            <Slider label={funding.title}>
              {payment.steps.map((step, i) => (
                <li key={step} className={i === 3 ? "is-decision" : undefined}>
                  <span>{step}</span>
                  {i < 4 && <Join />}
                </li>
              ))}
            </Slider>
            <div className="cost-split">
              <p className="small-label">{payment.cost}</p>
              <div className="cost-bar" aria-hidden>
                <i />
                <i />
              </div>
              <div className="cost-key">
                <p className="cost-programme">{payment.programme}</p>
                <p className="cost-you">{payment.you}</p>
              </div>
            </div>
            <figcaption className="fine-print">{payment.note}</figcaption>
          </figure>
        </div>
      </section>

      <section id="programmes">
        <div className="shell">
          <SectionHead title={programmes.title}>
            <p>{programmes.note}</p>
          </SectionHead>
          {programmes.rows.map((row) => (
            <Fold as="article" key={row.name} className="programme">
              <div>
                <h3>
                  <FoldButton>
                    <bdi>{row.name}</bdi>
                  </FoldButton>
                </h3>
                {row.closed && <p className="tag-closed">{programmes.closed}</p>}
                <p className="programme-by">
                  {programmes.by} <bdi>{row.by}</bdi>
                </p>
              </div>
              <div className="fold-body">
                <p className="small-label">{programmes.who}</p>
                <p>{row.who}</p>
                <p className="small-label programme-next">{programmes.can}</p>
                <p>{row.can}</p>
              </div>
              <div className="fold-body">
                <p className="small-label">{programmes.support}</p>
                <ul className="programme-support">
                  {row.support.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="fine-print">{row.note}</p>
              </div>
            </Fold>
          ))}
          <div className="disclaimer fine-print">
            <p>{programmes.checked}</p>
            <p>{programmes.disclaimer}</p>
          </div>
        </div>
      </section>

      <section className="tinted cover" id="cover">
        <div className="shell split">
          <div>
            <h2>{cover.title}</h2>
            <p className="lead mt-3.5">{cover.text}</p>
          </div>
          <div>
            <ul className="cover-list">
              {cover.rows.map((row) => (
                <li key={row.title}>
                  <div>
                    <h3>{row.title}</h3>
                    <p>{row.text}</p>
                  </div>
                  <p className="cover-named">
                    <Tick />
                    <span>{cover.named}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="cover-note">{cover.note}</p>
          </div>
        </div>
      </section>

      <section id="example">
        <div className="shell">
          <SectionHead title={example.title}>
            <p>{example.text}</p>
          </SectionHead>
          <div className="example-frame">
            <table className="example-table">
              <thead>
                <tr>
                  {example.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {example.rows.map(([project, ...amounts]) => (
                  <tr key={project}>
                    <th scope="row">{project}</th>
                    {amounts.map((amount, i) => (
                      <td key={example.columns[i + 1]}>
                        <span className="inline-label">{example.columns[i + 1]}</span>
                        {amount}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine-print example-note">{example.note}</p>
        </div>
      </section>

      <section className="tinted" id="steps">
        <div className="shell">
          <SectionHead title={steps.title}>
            <p>{steps.text}</p>
          </SectionHead>
          <Slider label={steps.title} className="steps-six">
            {steps.rows.map((row, i) => (
              <li key={row.title}>
                <StepCard step={i} number={i + 1} title={row.title} last={i === 5}>
                  <p className="step-who">{row.who}</p>
                  <p>{row.text}</p>
                </StepCard>
              </li>
            ))}
          </Slider>
        </div>
      </section>

      <section className="readiness-section">
        <div className="shell split">
          <div>
            <h2>{check.title}</h2>
            <p className="lead mt-3.5">{check.text}</p>
          </div>
          <ReadinessCheck words={check} />
        </div>
      </section>

      <section className="tinted decisions">
        <div className="shell two-columns">
          <div>
            <h2>{institution.title}</h2>
            <ul className="dot-list">
              {institution.rows.map((row) => (
                <li key={row}>{row}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{givenx.title}</h2>
            <ul className="tick-list">
              {givenx.rows.map((row) => (
                <li key={row}>
                  <Tick />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="faq" id="questions">
        <div className="shell split">
          <h2>{faq.title}</h2>
          <Questions rows={faq.rows} />
        </div>
      </section>

      <Closing text={funding.ctaText} action={funding.cta} topic="funding" />
    </>
  );
}
