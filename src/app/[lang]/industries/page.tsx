import type { Metadata } from "next";
import { IndustryGrid } from "@/components/cards";
import Closing from "@/components/Closing";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/industries", t.ui.industries, t.industriesPage.lead);
}

export default async function IndustriesPage() {
  const { t } = await getContent();
  const page = t.industriesPage;
  return (
    <>
      <section className="page-top">
        <div className="shell">
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>
        </div>
      </section>
      <section className="industry-list">
        <div className="shell">
          <IndustryGrid long />
        </div>
      </section>
      <Closing text={page.ctaText} action={page.cta} />
    </>
  );
}
