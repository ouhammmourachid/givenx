/**
 * What is the same in every language: addresses, links between pages, tools and company details.
 * The words are in en.ts, fr.ts and ar.ts.
 */

export const brand = {
  name: "GivenX",
  email: "hello@givenx.tech",
  url: "https://givenx.vercel.app",
};

/**
 * Shown on the legal notice, and on the privacy page for the retention period.
 * An empty line stays off the page, so fill these in before the site goes live.
 */
export const company = {
  company: "",
  form: "",
  office: "",
  ids: "",
  director: "",
  host: "Vercel Inc.",
  retention: { en: "", fr: "", ar: "" },
};

export const locales = {
  en: { name: "English", short: "EN", dir: "ltr" },
  fr: { name: "Français", short: "FR", dir: "ltr" },
  ar: { name: "العربية", short: "عربي", dir: "rtl" },
} as const;

export type Lang = keyof typeof locales;
export const languages = Object.keys(locales) as Lang[];
export const defaultLanguage: Lang = "en";
export const isLang = (value: string): value is Lang => value in locales;

/* ---------- solutions ---------- */

export const solutionSlugs = [
  "business-systems",
  "integration",
  "ai-automation",
  "data-bi",
  "cloud-security",
  "industry-solutions",
  "managed-services",
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

/** Same order as `solutionGroups` in the language files. */
export const solutionGroups: SolutionSlug[][] = [
  ["business-systems", "industry-solutions"],
  ["integration", "ai-automation", "data-bi"],
  ["cloud-security", "managed-services"],
];

export const relatedSolutions: Record<SolutionSlug, SolutionSlug[]> = {
  "business-systems": ["integration", "data-bi"],
  integration: ["business-systems", "ai-automation"],
  "ai-automation": ["integration", "data-bi"],
  "data-bi": ["integration", "business-systems"],
  "cloud-security": ["managed-services", "integration"],
  "industry-solutions": ["business-systems", "integration"],
  "managed-services": ["cloud-security", "data-bi"],
};

/** The solution behind each situation of the home page. */
export const situationSolutions: SolutionSlug[] = ["integration", "ai-automation", "data-bi", "business-systems", "integration"];

/** The solutions that answer each need of the solutions page. */
export const needSolutions: SolutionSlug[][] = [
  ["integration", "business-systems"],
  ["ai-automation", "integration"],
  ["data-bi", "integration"],
  ["business-systems", "ai-automation", "industry-solutions"],
  ["integration", "data-bi"],
  ["cloud-security", "managed-services"],
];

/* ---------- services ---------- */

export const serviceSlugs = ["diagnostic", "financing", "setup", "connection", "automation", "reporting", "support"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** Before, during and after the project: same order as `phases` in the language files. */
export const serviceGroups: ServiceSlug[][] = [["diagnostic", "financing"], ["setup", "connection", "automation", "reporting"], ["support"]];

export const serviceTools: Partial<Record<ServiceSlug, string[]>> = {
  setup: ["Odoo"],
  connection: ["n8n", "Make"],
  automation: ["n8n", "Make", "OpenAI"],
  reporting: ["Power BI", "Metabase"],
};

export const serviceSolutions: Record<ServiceSlug, SolutionSlug[]> = {
  diagnostic: [],
  financing: [],
  setup: ["business-systems", "industry-solutions"],
  connection: ["integration", "cloud-security"],
  automation: ["ai-automation"],
  reporting: ["data-bi"],
  support: ["managed-services", "cloud-security"],
};

/** The tools of the home page: same order as `home.tools.uses` in the language files. */
export const toolkit = [["Odoo"], ["n8n", "Make", "OpenAI"], ["Power BI", "Metabase"], ["AWS", "Azure"]];

/** Which of the six steps belong to each of the three phases. */
export const stepsByPhase = [[0, 1], [2, 3, 4], [5]];

/* ---------- industries ---------- */

export const industrySlugs = [
  "manufacturing",
  "agriculture",
  "tourism",
  "distribution",
  "transport",
  "construction",
  "professional-services",
] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

/** The solution behind each of the three first projects of an industry. */
export const industryProjects: Record<IndustrySlug, SolutionSlug[]> = {
  manufacturing: ["industry-solutions", "business-systems", "data-bi"],
  agriculture: ["industry-solutions", "data-bi", "ai-automation"],
  tourism: ["integration", "ai-automation", "data-bi"],
  distribution: ["integration", "business-systems", "ai-automation"],
  transport: ["ai-automation", "industry-solutions", "data-bi"],
  construction: ["business-systems", "industry-solutions", "integration"],
  "professional-services": ["ai-automation", "data-bi", "integration"],
};

/* ---------- pages ---------- */

export const pages = ["solutions", "services", "industries", "approach", "funding", "about", "contact", "legal", "privacy"] as const;
export type Page = (typeof pages)[number];

/** Every address of the site, without its language. The home page is "". */
export const paths: string[] = [
  "",
  ...pages.map((page) => `/${page}`),
  ...solutionSlugs.map((slug) => `/solutions/${slug}`),
  ...industrySlugs.map((slug) => `/industries/${slug}`),
];

/** What a visitor was reading before the form, such as "solutions/data-bi" or "funding". */
export type Topic = `solutions/${SolutionSlug}` | `services/${ServiceSlug}` | `industries/${IndustrySlug}` | "funding";

export const isTopic = (value: string): value is Topic => {
  const [section, slug = ""] = value.split("/");
  const slugs: Record<string, readonly string[]> = { solutions: solutionSlugs, services: serviceSlugs, industries: industrySlugs, funding: [""] };
  return slugs[section]?.includes(slug) ?? false;
};
