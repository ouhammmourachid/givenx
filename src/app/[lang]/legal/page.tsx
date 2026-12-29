import type { Metadata } from "next";
import { MailLink } from "@/components/ui";
import { getContent } from "@/content";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/legal", t.legal.title, `GivenX Technology. ${t.ui.group}.`);
}

export default async function LegalPage() {
  const { t } = await getContent();
  const { legal } = t;
  const details = (["company", "form", "office", "ids", "director"] as const).filter((key) => company[key]);
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{legal.title}</h1>
        </div>
      </section>
      <section className="legal">
        <div className="shell">
          <dl>
            <div>
              <dt>{legal.publisher}</dt>
              <dd>{t.privacy.controllerText}</dd>
            </div>
            {details.map((key) => (
              <div key={key}>
                <dt>{legal[key]}</dt>
                <dd>{company[key]}</dd>
              </div>
            ))}
            <div>
              <dt>{legal.contact}</dt>
              <dd>
                <MailLink />, {t.ui.city}
              </dd>
            </div>
            <div>
              <dt>{legal.host}</dt>
              <dd>
                <bdi>{company.host}</bdi>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
