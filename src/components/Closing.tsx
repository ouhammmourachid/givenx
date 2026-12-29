import { getContent } from "@/content";
import type { Topic } from "@/content/site";
import { toContact } from "@/lib/links";
import ClosingPattern from "./drawings/ClosingPattern";
import { ButtonLink } from "./ui";

/** The last call to act. Its words change with the page. `raised` leaves more room above it. */
export default async function Closing({ text, action, topic, raised = false }: { text?: string; action?: string; topic?: Topic; raised?: boolean }) {
  const { lang, t } = await getContent();
  return (
    <div className={raised ? "closing is-raised" : "closing"}>
      <div className="closing-card">
        <ClosingPattern />
        {text ? (
          <section className="closing-text is-inner">
            <p>{text}</p>
            <div>
              <ButtonLink href={toContact(lang, topic)} className="btn-light">
                {action}
              </ButtonLink>
            </div>
          </section>
        ) : (
          <section className="closing-text">
            <h2>{t.closing.title}</h2>
            <div>
              <p>{t.closing.text}</p>
              <ButtonLink href={toContact(lang, topic)} className="btn-light">
                {t.ui.ctaLong}
              </ButtonLink>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
