import type { Dictionary } from "@/content/dictionaries";
import type { IndustrySlug, ServiceSlug, SolutionSlug, Topic } from "@/content/site";

/** The name of what a visitor was reading before the form. */
export function topicName(t: Dictionary, topic: Topic): string {
  const [section, slug] = topic.split("/");
  if (section === "solutions") return t.solutions[slug as SolutionSlug].name;
  if (section === "services") return t.services[slug as ServiceSlug].name;
  if (section === "industries") return t.industries[slug as IndustrySlug].name;
  return t.ui.funding;
}
