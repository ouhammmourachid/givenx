import Link from "next/link";
import type { Metadata } from "next";
import { ServiceLink } from "@/components/cards";
import Closing from "@/components/Closing";
import Glyph from "@/components/drawings/Glyph";
import { Join, Tick } from "@/components/drawings/marks";
import { Fold, FoldButton } from "@/components/Fold";
import { ArrowLink, SectionHead, ToolNames } from "@/components/ui";
import { getContent } from "@/content";
import { serviceGroups, serviceSolutions, serviceTools, type ServiceSlug } from "@/content/site";
import { to, toContact } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/services", t.ui.services, t.servicesPage.lead);
}

export default async function ServicesPage() {
  const { t } = await getContent();
  const page = t.servicesPage;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>
        </div>
      </section>

      <section className="service-jump">
        <div className="shell">
          {serviceGroups.map((slugs, i) => (
            <div key={t.phases[i]}>
              {i < 2 && <Join />}
              <p className="phase">{t.phases[i]}</p>
              <ul>
                {slugs.map((slug) => (
                  <li key={slug}>
                    <ServiceLink slug={slug} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {serviceGroups.map((slugs, i) => (
        <section key={t.phases[i]} className={i === 1 ? undefined : "tinted"}>
          <div className="shell">
            <SectionHead title={t.phases[i]}>
              <p className="lead">{page.phaseTexts[i]}</p>
            </SectionHead>
            {slugs.map((slug) => (
              <Service key={slug} slug={slug} />
            ))}
          </div>
        </section>
      ))}

      <Closing text={page.ctaText} action={page.cta} raised />
    </>
  );
}

async function Service({ slug }: { slug: ServiceSlug }) {
  const { lang, t } = await getContent();
  const page = t.servicesPage;
  const service = t.services[slug];
  const tools = serviceTools[slug];
  const solutions = serviceSolutions[slug];
  return (
    <Fold as="article" id={slug} className="service">
      <div className="service-columns">
        <div>
          <h3>
            <FoldButton>{service.name}</FoldButton>
          </h3>
          {slug === "diagnostic" && <p className="tag">{page.start}</p>}
          <p className="service-summary">{service.summary}</p>
          <p className="service-when fold-body">
            <span className="small-label">{page.when}</span>
            {service.when}
          </p>
        </div>
        <div className="fold-body">
          <p className="small-label">{page.does}</p>
          <ul className="dot-list">
            {service.does.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="fold-body">
          <p className="small-label">{page.receive}</p>
          <ul className="tick-list">
            {service.receive.map((line) => (
              <li key={line}>
                <Tick />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="service-foot fold-body">
        <div className="service-links">
          {tools && (
            <div>
              <p className="small-label">{page.tools}</p>
              <p className="service-tools">
                <ToolNames names={tools} rtl={lang === "ar"} />
              </p>
            </div>
          )}
          {solutions.length > 0 && (
            <div>
              <p className="small-label">{page.related}</p>
              <p className="solution-chips">
                {solutions.map((solution) => (
                  <Link key={solution} href={to(lang, `/solutions/${solution}`)}>
                    <Glyph solution={solution} />
                    <span>{t.solutions[solution].name}</span>
                  </Link>
                ))}
              </p>
            </div>
          )}
          {slug === "financing" && <ArrowLink href={to(lang, "/funding")}>{page.programmes}</ArrowLink>}
        </div>
        <ArrowLink href={toContact(lang, `services/${slug}`)}>{page.ask}</ArrowLink>
      </div>
    </Fold>
  );
}
