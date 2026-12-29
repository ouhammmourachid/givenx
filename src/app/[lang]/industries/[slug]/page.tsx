import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IndustryPicture } from "@/components/cards";
import Closing from "@/components/Closing";
import Glyph from "@/components/drawings/Glyph";
import { Join, LooseCard, Tick } from "@/components/drawings/marks";
import Slider from "@/components/Slider";
import { Breadcrumb, ButtonLink, LinkName, SectionHead } from "@/components/ui";
import { getContent } from "@/content";
import { industryProjects, industrySlugs, type IndustrySlug } from "@/content/site";
import { to, toContact } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

/* Every page of this route is built in advance, so its whole content can stand in the page and needs no placeholder. */
export const instant = false;

type Props = PageProps<"/[lang]/industries/[slug]">;

const isIndustry = (slug: string): slug is IndustrySlug => industrySlugs.some((known) => known === slug);

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getContent();
  return isIndustry(slug) ? pageMetadata(lang, `/industries/${slug}`, t.industries[slug].name, t.industries[slug].lead) : {};
}

/** The scene of an industry, cut three ways: for a phone, a tablet and a computer. Each file is already the size it needs. */
function Scene({ slug, alt }: { slug: IndustrySlug; alt: string }) {
  const cut = (size: string, width: number, height: number) =>
    getImageProps({ src: `/industries/${slug}-${size}.webp`, width, height, alt, unoptimized: true, loading: "eager", fetchPriority: "high" }).props;
  const phone = cut("phone", 860, 860);
  const tablet = cut("tablet", 1400, 820);
  const { alt: text, ...computer } = cut("computer", 1300, 917);
  return (
    <picture>
      <source media="(max-width: 719px)" srcSet={phone.src} width={phone.width} height={phone.height} />
      <source media="(max-width: 1079px)" srcSet={tablet.src} width={tablet.width} height={tablet.height} />
      <img alt={text} {...computer} />
    </picture>
  );
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  if (!isIndustry(slug)) notFound();
  const { lang, t } = await getContent();
  const industry = t.industries[slug];
  const page = t.industryPage;
  const topic = `industries/${slug}` as const;
  return (
    <>
      <section className="scene">
        <div className="shell scene-shell">
          <Breadcrumb parent={{ label: t.ui.industries, path: "/industries" }} title={industry.name} />
          <div className="scene-text">
            <h1>{industry.name}</h1>
            <p className="lead">{industry.lead}</p>
            <div className="actions">
              <ButtonLink href={toContact(lang, topic)}>{page.cta}</ButtonLink>
            </div>
          </div>
        </div>
        <Scene slug={slug} alt={industry.picture} />
        <p className="scene-caption">
          <span className="shell block">{page.caption}</span>
        </p>
      </section>

      <section>
        <div className="shell">
          <SectionHead title={page.chain}>
            <p className="fine-print">{page.note}</p>
          </SectionHead>
          <Slider label={page.chain} className="chain">
            {industry.chain.map((link, i) => (
              <li key={link.title}>
                <h3>
                  {link.title}
                  {i < 4 && <Join />}
                </h3>
                <p className="chain-often">
                  <LooseCard index={i} />
                  <span>
                    <span className="inline-label">{page.often}</span>
                    {link.often}
                  </span>
                </p>
                <p className="chain-could">
                  <Tick />
                  <span>
                    <span className="inline-label">{page.could}</span>
                    {link.could}
                  </span>
                </p>
              </li>
            ))}
          </Slider>
        </div>
      </section>

      <section className="tinted first-projects">
        <div className="shell">
          <h2>{page.firstProjects}</h2>
          <ul>
            {industry.firstProjects.map((project, i) => {
              const solution = industryProjects[slug][i];
              return (
                <li key={project}>
                  <Link href={to(lang, `/solutions/${solution}`)}>
                    <Glyph solution={solution} />
                    <strong>{project}</strong>
                    <em>
                      <LinkName>{t.solutions[solution].name}</LinkName>
                    </em>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section>
        <div className="shell">
          <h2>{page.others}</h2>
          <ul className="industry-others">
            {industrySlugs
              .filter((other) => other !== slug)
              .map((other) => (
                <li key={other}>
                  <Link href={to(lang, `/industries/${other}`)}>
                    <IndustryPicture slug={other} />
                    <strong>{t.industries[other].name}</strong>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <Closing text={page.ctaText} action={page.cta} topic={topic} />
    </>
  );
}
