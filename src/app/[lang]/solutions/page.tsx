import type { Metadata } from "next";
import { SolutionCard } from "@/components/cards";
import Closing from "@/components/Closing";
import SolutionFinder from "@/components/SolutionFinder";
import { getContent } from "@/content";
import { needSolutions, solutionGroups } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  return pageMetadata(lang, "/solutions", t.ui.solutions, `${t.home.solutions.text} ${t.solutionsPage.label}`);
}

export default async function SolutionsPage() {
  const { t } = await getContent();
  const { title, label, any, needs, found, cta, ctaText } = t.solutionsPage;
  return (
    <>
      <SolutionFinder
        words={{ title, label, any, found }}
        needs={needs.map((name, i) => ({ name, solutions: needSolutions[i] }))}
        groups={solutionGroups.map((slugs, i) => ({
          ...t.solutionGroups[i],
          cards: slugs.map((slug) => ({ slug, card: <SolutionCard slug={slug} /> })),
        }))}
      />
      <Closing text={ctaText} action={cta} />
    </>
  );
}
