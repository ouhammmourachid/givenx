import { isLang, isTopic, type Lang, type Topic } from "@/content/site";

/** The address of a page in a language: `to("fr", "/solutions")` is "/fr/solutions". */
export const to = (lang: Lang, path = "") => `/${lang}${path}`;

/** The form, with what the visitor was reading, so that the request can name it. */
export const toContact = (lang: Lang, topic?: Topic) => to(lang, topic ? `/contact?about=${topic}` : "/contact");

/** Splits "/fr/solutions/data-bi" into "fr" and "/solutions/data-bi". */
export function splitPath(pathname: string): { lang?: Lang; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  return isLang(first) ? { lang: first, path: rest.length ? `/${rest.join("/")}` : "" } : { path: pathname };
}

/** The topic a page is about, if the form can name it. */
export function topicOf(path: string): Topic | undefined {
  const topic = path.slice(1);
  return isTopic(topic) ? topic : undefined;
}
