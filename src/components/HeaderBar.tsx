"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { languages, locales, type Lang } from "@/content/site";
import { splitPath, to, toContact, topicOf } from "@/lib/links";
import { Chevron } from "./icons";
import Logo from "./Logo";

type Labels = Record<"menu" | "close" | "home" | "language" | "solutions" | "cta" | "ctaShort", string>;

export default function HeaderBar({
  lang,
  labels,
  links,
  panel,
  menu,
}: {
  lang: Lang;
  labels: Labels;
  links: { label: string; path: string }[];
  panel: ReactNode;
  menu: ReactNode;
}) {
  const pathname = usePathname();
  const { path } = splitPath(pathname);
  const [open, setOpen] = useState<"panel" | "menu" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // close whatever is open when the page changes
  const [previous, setPrevious] = useState(pathname);
  if (pathname !== previous) {
    setPrevious(pathname);
    setOpen(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      (open === "panel" ? panelButton : menuButton).current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (open === "panel" && !panelRef.current?.contains(target) && !panelButton.current?.contains(target)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    document.body.style.overflow = open === "menu" ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.body.style.overflow = "";
    };
  }, [open]);

  /** A link to the page being read changes nothing, so it closes the menu itself. */
  const closeOnLink = (event: React.MouseEvent) => {
    if ((event.target as Element).closest("a")) setOpen(null);
  };

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${open === "menu" ? "menu-open" : ""}`}
      onBlur={(event) => {
        if (open === "panel" && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(null);
      }}
    >
      <div className="shell header-bar">
        <Link className="logo" href={to(lang)} aria-label={`GivenX, ${labels.home}`}>
          <Logo variant="dark" priority />
        </Link>
        <nav className="main-nav" aria-label={labels.menu}>
          <button
            ref={panelButton}
            type="button"
            className="nav-link"
            aria-expanded={open === "panel"}
            aria-controls="solutions-panel"
            aria-current={path.startsWith("/solutions") ? "true" : undefined}
            onClick={() => setOpen(open === "panel" ? null : "panel")}
          >
            {labels.solutions}
            <Chevron />
          </button>
          {links.map((link) => (
            <NavLink key={link.path} className="nav-link" href={to(lang, link.path)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <LanguageSwitch lang={lang} label={labels.language} />
          <ContactButton lang={lang} className="btn-sm">
            <span className="label-long">{labels.cta}</span>
            <span className="label-short">{labels.ctaShort}</span>
          </ContactButton>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-expanded={open === "menu"}
            aria-controls="mobile-menu"
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            <span>{open === "menu" ? labels.close : labels.menu}</span>
            <span className="menu-icon" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
      <div ref={panelRef} className="solutions-panel" id="solutions-panel" hidden={open !== "panel"} onClick={closeOnLink}>
        {panel}
      </div>
      <div className="mobile-menu" id="mobile-menu" hidden={open !== "menu"} onClick={closeOnLink}>
        {menu}
      </div>
    </header>
  );
}

export function NavLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link className={className} href={href} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}

/** The way to the form. It isn't shown in the bar while the form itself is being read. */
export function ContactButton({ lang, className = "", children }: { lang: Lang; className?: string; children: ReactNode }) {
  const { path } = splitPath(usePathname());
  if (className && path === "/contact") return null;
  return (
    <Link className={`btn ${className}`.trim()} href={toContact(lang, topicOf(path))}>
      {children}
    </Link>
  );
}

/** The same page in the three languages. */
export function LanguageSwitch({ lang, label }: { lang: Lang; label?: string }) {
  const { path } = splitPath(usePathname());
  return (
    <div className="language-switch" role={label ? "group" : undefined} aria-label={label}>
      {languages.map((code) => (
        <Link key={code} href={to(code, path)} lang={code} aria-label={locales[code].name} aria-current={code === lang ? "true" : undefined}>
          {locales[code].short}
        </Link>
      ))}
    </div>
  );
}
