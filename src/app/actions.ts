"use server";

import { dictionaryOf } from "@/content/dictionaries";
import { isLang, type Lang } from "@/content/site";
import { readRequest, type ContactRequest, type SendResult } from "@/lib/request";
import { topicName } from "@/lib/topics";

/** Passes a request from the form on to CONTACT_WEBHOOK_URL, as JSON in plain words. Nothing is stored here. */
export async function sendRequest(lang: Lang, input: ContactRequest): Promise<SendResult> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  const request = readRequest(input);
  if (!url || !request || !isLang(lang)) return "failed";

  const t = dictionaryOf(lang);
  const { situations, sector, topic, consent, ...rest } = request;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...rest,
        language: lang,
        about: topic ? topicName(t, topic) : "",
        situations: situations.map((i) => t.contact.situation.options[i]),
        sector: sector === "other" || sector === "" ? t.contact.company.other : t.industries[sector].name,
        consent,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
