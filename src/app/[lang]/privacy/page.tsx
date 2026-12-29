import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MailLink } from "@/components/ui";
import { getContent } from "@/content";
import { company } from "@/content/site";
import { sendsDirectly } from "@/lib/request";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/privacy", t.privacy.title, t.privacy.lead);
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

export default async function PrivacyPage() {
  const { lang, t } = await getContent();
  const { privacy } = t;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{privacy.title}</h1>
          <p className="lead">{privacy.lead}</p>
        </div>
      </section>
      <section className="legal">
        <div className="shell">
          <Part title={privacy.controller}>
            <p>{privacy.controllerText}</p>
          </Part>
          <Part title={privacy.collected}>
            <p>{privacy.form}</p>
            <p>{sendsDirectly() ? privacy.bySite : privacy.byEmail}</p>
            <p>{privacy.students}</p>
          </Part>
          <Part title={privacy.purposes}>
            {privacy.purposesText.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Part>
          {company.retention[lang] && (
            <Part title={privacy.retention}>
              <p>{company.retention[lang]}</p>
            </Part>
          )}
          <Part title={privacy.rights}>
            {privacy.rightsText.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              <MailLink />
            </p>
          </Part>
          <Part title={privacy.hosting}>
            <p>{privacy.hostingText}</p>
          </Part>
        </div>
      </section>
    </>
  );
}
