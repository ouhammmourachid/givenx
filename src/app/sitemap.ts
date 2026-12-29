import type { MetadataRoute } from "next";
import { brand, languages, paths } from "@/content/site";
import { to } from "@/lib/links";

/** Every page in every language, each with its other languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: `${brand.url}${to(lang, path)}`,
      alternates: { languages: Object.fromEntries(languages.map((code) => [code, `${brand.url}${to(code, path)}`])) },
    })),
  );
}
