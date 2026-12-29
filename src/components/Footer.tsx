import Link from "next/link";
import { getContent } from "@/content";
import { industrySlugs, serviceSlugs, solutionGroups } from "@/content/site";
import { to } from "@/lib/links";
import HashLink from "./HashLink";
import { MailIcon, PinIcon } from "./icons";
import Logo from "./Logo";
import { MailLink } from "./ui";

export default async function Footer() {
  const { lang, t } = await getContent();
  const columns = [
    { title: t.ui.solutions, items: solutionGroups.flat().map((slug) => ({ path: `/solutions/${slug}`, name: t.solutions[slug].name })) },
    { title: t.ui.services, items: serviceSlugs.map((slug) => ({ path: `/services#${slug}`, name: t.services[slug].name })) },
    { title: t.ui.industries, items: industrySlugs.map((slug) => ({ path: `/industries/${slug}`, name: t.industries[slug].name })) },
  ];
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <div>
            <Link href={to(lang)} aria-label={`GivenX, ${t.ui.home}`}>
              <Logo variant="light" />
            </Link>
          </div>
          <div>
            <p>{t.ui.position}</p>
            <p className="footer-group">{t.ui.group}</p>
          </div>
          <ul className="footer-contact">
            <li>
              <MailIcon />
              <MailLink />
            </li>
            <li>
              <PinIcon />
              <span>{t.ui.city}</span>
            </li>
          </ul>
        </div>
        <div className="footer-columns">
          {columns.map((column) => (
            <div key={column.title} className="footer-column">
              <p className="group-title">{column.title}</p>
              <ul>
                {column.items.map((item) => (
                  <li key={item.path}>
                    <HashLink href={to(lang, item.path)}>{item.name}</HashLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-end">
          <ul>
            {/* on a computer these three have a column of their own above */}
            {(["solutions", "services", "industries"] as const).map((page) => (
              <li key={page} className="desktop-elsewhere">
                <Link href={to(lang, `/${page}`)}>{t.ui[page]}</Link>
              </li>
            ))}
            {(["approach", "funding", "about", "contact"] as const).map((page) => (
              <li key={page}>
                <Link href={to(lang, `/${page}`)}>{t.ui[page]}</Link>
              </li>
            ))}
          </ul>
          <p className="footer-legal">
            <Link href={to(lang, "/legal")}>{t.ui.legal}</Link>
            <Link href={to(lang, "/privacy")}>{t.ui.privacy}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
