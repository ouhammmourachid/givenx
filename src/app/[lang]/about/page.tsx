import type { Metadata } from "next";
import { Fragment } from "react";
import Assembles from "@/components/Assembles";
import Closing from "@/components/Closing";
import CardBand from "@/components/drawings/CardBand";
import { Emphasis } from "@/components/ui";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/about", t.ui.about, `${t.about.title} ${t.about.belief}`);
}

/** Each sentence of the tagline stays whole at the end of a line. */
function Tagline({ children }: { children: string }) {
  return children.match(/[^.]+\./g)?.map((sentence, i) => (
    <Fragment key={sentence}>
      {i > 0 && " "}
      <span>{sentence.trim()}</span>
    </Fragment>
  ));
}

export default async function AboutPage() {
  const { t } = await getContent();
  const { about } = t;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{about.title}</h1>
          <p className="group-line">
            <bdi>GivenX Group</bdi>
            <i aria-hidden />
            <bdi>GivenX Technology</bdi>
          </p>
          <p className="tagline">
            <Tagline>{t.ui.tagline}</Tagline>
          </p>
        </div>
      </section>

      <section className="story">
        <div className="shell">
          <p className="statement">
            <Emphasis>{about.intro}</Emphasis>
          </p>
          <div className="story-text">
            <p>{about.story}</p>
            <p className="story-belief">{about.belief}</p>
            <div>
              {about.method.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Assembles className="card-band" aria-hidden>
        <CardBand />
      </Assembles>

      <section className="about-group">
        <div className="shell split">
          <h2>{about.group.title}</h2>
          <div className="two-columns">
            <p>
              <Emphasis>{about.group.rows[0]}</Emphasis>
            </p>
            <div>
              {about.group.rows.slice(1).map((text) => (
                <p key={text}>
                  <Emphasis>{text}</Emphasis>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tinted does">
        <div className="shell split">
          <h2>{about.values.title}</h2>
          <dl className="two-columns">
            {about.values.rows.map((value) => (
              <div key={value.title}>
                <dt>{value.title}</dt>
                <dd>{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ambition">
        <div className="shell">
          <h2>{about.ambition.title}</h2>
          <p className="statement">{about.ambition.statement}</p>
          <div className="two-columns">
            <p>{about.ambition.text}</p>
            <p className="signature">
              <b>GivenX Technology</b>
              <span>{about.ambition.by}</span>
              <span className="tagline">
                <Tagline>{t.ui.tagline}</Tagline>
              </span>
            </p>
          </div>
        </div>
      </section>

      <Closing text={about.ctaText} action={about.cta} />
    </>
  );
}
