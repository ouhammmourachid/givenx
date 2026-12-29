import { industrySlugs, isTopic, type IndustrySlug, type Lang, type Topic } from "@/content/site";

/** What a visitor sends with the form. */
export type ContactRequest = {
  topic?: Topic;
  /** Positions in `contact.situation.options` of the language files. */
  situations: number[];
  more: string;
  company: string;
  sector: IndustrySlug | "other" | "";
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};

export const emptyRequest: ContactRequest = { situations: [], more: "", company: "", sector: "", name: "", email: "", phone: "", consent: false };

export type Field = "situations" | "company" | "sector" | "name" | "email" | "consent";

/** The fields still missing in each of the three steps, in the order of the page. */
export function missingFields(step: number, request: ContactRequest): Field[] {
  const checks: [Field, boolean][][] = [
    [["situations", request.situations.length > 0]],
    [
      ["company", request.company.trim() !== ""],
      ["sector", request.sector !== ""],
    ],
    [
      ["name", request.name.trim() !== ""],
      ["email", /^\S+@\S+\.\S+$/.test(request.email.trim())],
      ["consent", request.consent],
    ],
  ];
  return checks[step - 1].filter(([, filled]) => !filled).map(([field]) => field);
}

/**
 * With CONTACT_WEBHOOK_URL set, the form sends each request to that address, for example a workflow in n8n or Make.
 * Without it, the form opens the visitor's email app with the request filled in. Read when the site is built.
 */
export const sendsDirectly = () => Boolean(process.env.CONTACT_WEBHOOK_URL);

/** Reads what the browser sent, without trusting its shape. */
export function readRequest(value: unknown): ContactRequest | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const text = (key: string, limit: number) => (typeof input[key] === "string" ? input[key].trim().slice(0, limit) : "");
  const sector = text("sector", 40);
  const topic = text("topic", 60);
  const request: ContactRequest = {
    topic: isTopic(topic) ? topic : undefined,
    situations: Array.isArray(input.situations) ? [0, 1, 2, 3, 4, 5].filter((i) => (input.situations as unknown[]).includes(i)) : [],
    more: text("more", 2000),
    company: text("company", 200),
    sector: sector === "other" ? "other" : (industrySlugs.find((slug) => slug === sector) ?? ""),
    name: text("name", 200),
    email: text("email", 200),
    phone: text("phone", 40),
    consent: input.consent === true,
  };
  return [1, 2, 3].some((step) => missingFields(step, request).length) ? null : request;
}

export type SendResult = "sent" | "failed";
export type SendRequest = (lang: Lang, request: ContactRequest) => Promise<SendResult>;
