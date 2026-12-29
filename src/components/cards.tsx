import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import { industrySlugs, serviceGroups, type IndustrySlug, type ServiceSlug, type SolutionSlug } from "@/content/site";
import { to, toContact } from "@/lib/links";
import Glyph, { OtherSector } from "./drawings/Glyph";
import { Join } from "./drawings/marks";
import StepDrawing from "./drawings/StepDrawing";
import { Fold, FoldButton } from "./Fold";
import HashLink from "./HashLink";
import { RoundArrow } from "./icons";
import { LinkName, StepNumber } from "./ui";

export async function SolutionCard({ slug }: { slug: SolutionSlug }) {
  const { lang, t } = await getContent();
  return (
    <Link href={to(lang, `/solutions/${slug}`)}>
      <Glyph solution={slug} />
      <strong>
        <LinkName>{t.solutions[slug].name}</LinkName>
      </strong>
      <span>{t.solutions[slug].summary}</span>
    </Link>
  );
}

export async function ServiceLink({ slug, summary = false }: { slug: ServiceSlug; summary?: boolean }) {
  const { lang, t } = await getContent();
  return (
    <HashLink href={to(lang, `/services#${slug}`)}>
      <strong>
        <LinkName>{t.services[slug].name}</LinkName>
      </strong>
      {summary && <span>{t.services[slug].summary}</span>}
    </HashLink>
  );
}

/** The services in three moments: before, during and after the project. */
export async function ServiceMoments() {
  const { t } = await getContent();
  return serviceGroups.map((slugs, i) => (
    <Fold key={t.phases[i]} className="moment">
      <div>
        <h3 className="phase">
          <FoldButton>{t.phases[i]}</FoldButton>
        </h3>
        <p>{t.servicesPage.phaseTexts[i]}</p>
        {i < 2 && <Join down />}
      </div>
      <ul className="fold-body">
        {slugs.map((slug) => (
          <li key={slug}>
            <ServiceLink slug={slug} summary />
          </li>
        ))}
      </ul>
    </Fold>
  ));
}

export function IndustryPicture({ slug }: { slug: IndustrySlug }) {
  return (
    <span className="industry-picture">
      <Image src={`/industries/${slug}-card.webp`} width={640} height={460} sizes="(max-width: 719px) 50vw, 320px" alt="" />
    </span>
  );
}

/** A picture card for each industry, and one for the others. `long` adds a line of text to each. */
export async function IndustryGrid({ long = false }: { long?: boolean }) {
  const { lang, t } = await getContent();
  return (
    <ul className={long ? "industry-grid is-long" : "industry-grid"}>
      {industrySlugs.map((slug) => (
        <li key={slug}>
          <Link href={to(lang, `/industries/${slug}`)}>
            <IndustryPicture slug={slug} />
            <span className="industry-text">
              <strong>{t.industries[slug].name}</strong>
              {long && <span className="industry-summary">{t.industries[slug].summary}</span>}
            </span>
            <RoundArrow />
          </Link>
        </li>
      ))}
      <li>
        <Link href={toContact(lang)}>
          <span className="industry-picture">
            <OtherSector />
          </span>
          <span className="industry-text">
            <strong>{t.home.industries.other}</strong>
            {long && <span className="industry-summary">{t.industriesPage.otherText}</span>}
          </span>
          <RoundArrow />
        </Link>
      </li>
    </ul>
  );
}

/** One step of a line: its drawing, its number and name, and the arrow to the next one. */
export async function StepCard({
  step,
  number,
  title,
  last = false,
  children,
}: {
  step: number;
  number: number;
  title: string;
  last?: boolean;
  children: React.ReactNode;
}) {
  const { lang } = await getContent();
  return (
    <div className="step-card">
      <StepDrawing step={step} rtl={lang === "ar"} />
      <h3>
        <StepNumber>{number}</StepNumber>
        {title}
      </h3>
      {children}
      {!last && <Join />}
    </div>
  );
}
