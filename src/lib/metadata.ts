import type { Metadata } from "next";
import { defaultLanguage, languages, type Lang } from "@/content/site";
import { to } from "./links";

/** The title and description of a page, with its address in the other languages. The home page has no title of its own. */
export function pageMetadata(lang: Lang, path: string, title: string | null, description: string): Metadata {
  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: to(lang, path),
      languages: { ...Object.fromEntries(languages.map((code) => [code, to(code, path)])), "x-default": to(defaultLanguage, path) },
    },
  };
}
