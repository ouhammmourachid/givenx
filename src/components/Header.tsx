import Link from "next/link";
import { getContent } from "@/content";
import { industrySlugs, serviceSlugs, solutionGroups } from "@/content/site";
import { to, toContact } from "@/lib/links";
import Glyph from "./drawings/Glyph";
import HashLink from "./HashLink";
import HeaderBar, { ContactButton, LanguageSwitch, NavLink } from "./HeaderBar";
import { Plus } from "./icons";
import { ArrowLink, LinkName } from "./ui";

export default async function Header() {
  const { lang, t } = await getContent();
  const { menu, close, home, language, solutions, services, industries, approach, funding, about, cta, ctaShort } = t.ui;
  return (
    <HeaderBar
      lang={lang}
      labels={{ menu, close, home, language, solutions, cta, ctaShort }}
      links={[
        { label: services, path: "/services" },
        { label: industries, path: "/industries" },
        { label: approach, path: "/approach" },
        { label: funding, path: "/funding" },
        { label: about, path: "/about" },
      ]}
      panel={<SolutionsPanel />}
      menu={<MobileMenu />}
    />
  );
}

async function SolutionsPanel() {
  const { lang, t } = await getContent();
  return (
    <div className="shell">
      <div className="panel-groups">
        {solutionGroups.map((slugs, i) => (
          <div key={t.solutionGroups[i].title}>
            <p className="group-title">{t.solutionGroups[i].title}</p>
            <ul>
              {slugs.map((slug) => (
                <li key={slug}>
                  <Link href={to(lang, `/solutions/${slug}`)}>
                    <Glyph solution={slug} />
                    <span>{t.solutions[slug].name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="panel-end">
        <p>
          {t.ui.notSure} {t.ui.notSureText}
        </p>
        <div>
          <ArrowLink href={to(lang, "/solutions")}>{t.ui.allSolutions}</ArrowLink>
          <ArrowLink href={toContact(lang)}>{t.ui.cta}</ArrowLink>
        </div>
      </div>
    </div>
  );
}

async function MobileMenu() {
  const { lang, t } = await getContent();
  const groups = [
    {
      path: "/solutions",
      label: t.ui.solutions,
      all: t.ui.allSolutions,
      items: solutionGroups.flat().map((slug) => ({ href: to(lang, `/solutions/${slug}`), name: t.solutions[slug].name })),
    },
    {
      path: "/services",
      label: t.ui.services,
      all: t.ui.allServices,
      items: serviceSlugs.map((slug) => ({ href: to(lang, `/services#${slug}`), name: t.services[slug].name })),
    },
    {
      path: "/industries",
      label: t.ui.industries,
      all: t.ui.allIndustries,
      items: industrySlugs.map((slug) => ({ href: to(lang, `/industries/${slug}`), name: t.industries[slug].name })),
    },
  ];
  return (
    <>
      <nav aria-label={t.ui.menu}>
        {groups.map((group) => (
          <details key={group.path}>
            <summary>
              {group.label}
              <Plus />
            </summary>
            <ul>
              {group.items.map((item) => (
                <li key={item.href}>
                  <HashLink href={item.href}>{item.name}</HashLink>
                </li>
              ))}
              <li>
                <Link className="mobile-all" href={to(lang, group.path)}>
                  <span>
                    <LinkName>{group.all}</LinkName>
                  </span>
                </Link>
              </li>
            </ul>
          </details>
        ))}
        {(["approach", "funding", "about", "contact"] as const).map((page) => (
          <NavLink key={page} className="mobile-link" href={to(lang, `/${page}`)}>
            {t.ui[page]}
          </NavLink>
        ))}
      </nav>
      <div className="mobile-end">
        <ContactButton lang={lang}>{t.ui.ctaLong}</ContactButton>
        <LanguageSwitch lang={lang} />
      </div>
    </>
  );
}
