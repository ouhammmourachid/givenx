import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { dictionaryOf } from "./dictionaries";
import { isLang } from "./site";

export type { Dictionary } from "./dictionaries";

/** The language of the address being shown, and its words. For Server Components. */
export async function getContent() {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();
  return { lang, t: dictionaryOf(lang) };
}
