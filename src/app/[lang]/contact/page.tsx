import type { Metadata } from "next";
import { sendRequest } from "@/app/actions";
import ContactForm from "@/components/ContactForm";
import { MailIcon, PinIcon } from "@/components/icons";
import { MailLink } from "@/components/ui";
import { getContent } from "@/content";
import { industrySlugs, serviceSlugs, solutionSlugs, type IndustrySlug, type Topic } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { sendsDirectly } from "@/lib/request";
import { topicName } from "@/lib/topics";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/contact", t.ui.contact, t.contact.lead);
}

const topics: Topic[] = [
  ...solutionSlugs.map((slug): Topic => `solutions/${slug}`),
  ...serviceSlugs.map((slug): Topic => `services/${slug}`),
  ...industrySlugs.map((slug): Topic => `industries/${slug}`),
  "funding",
];

export default async function ContactPage() {
  const { lang, t } = await getContent();
  const { contact } = t;
  return (
    <section className="contact">
      <div className="shell">
        <ContactForm
          lang={lang}
          words={contact}
          names={{
            topics: Object.fromEntries(topics.map((topic) => [topic, topicName(t, topic)])) as Record<Topic, string>,
            sectors: Object.fromEntries(industrySlugs.map((slug) => [slug, t.industries[slug].name])) as Record<IndustrySlug, string>,
          }}
          send={sendsDirectly() ? sendRequest : undefined}
        />
        <aside className="contact-aside">
          <h2>{contact.after.title}</h2>
          <ol>
            {contact.after.rows.map((row, i) => (
              <li key={row}>
                <b>{i + 1}</b>
                <span>{row}</span>
              </li>
            ))}
          </ol>
          <h2>{contact.write}</h2>
          <p className="contact-line">
            <MailIcon />
            <MailLink />
          </p>
          <p className="contact-line">
            <PinIcon />
            <span>{t.ui.city}</span>
          </p>
          <h2>{contact.students.title}</h2>
          <p>{contact.students.text}</p>
        </aside>
      </div>
    </section>
  );
}
