import { getContent } from "@/content";
import { to } from "@/lib/links";
import StepDrawing from "./drawings/StepDrawing";
import { ArrowLink, ButtonLink } from "./ui";

export default async function NotFoundNotice() {
  const { lang, t } = await getContent();
  return (
    <section className="not-found">
      <div className="shell">
        <StepDrawing step={0} rtl={lang === "ar"} />
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <div className="actions">
          <ButtonLink href={to(lang)}>{t.contact.done.home}</ButtonLink>
          <ArrowLink href={to(lang, "/solutions")}>{t.ui.allSolutions}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
