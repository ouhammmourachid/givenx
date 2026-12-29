import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { getContent } from "@/content";
import { brand } from "@/content/site";
import { to } from "@/lib/links";
import { Plus, RoundArrow, SmallArrow } from "./icons";

export function ButtonLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="arrow-link">
      <span>{children}</span>
      <RoundArrow />
    </Link>
  );
}

/** A name that opens a page. Its last word and the arrow stay on the same line. */
export function LinkName({ children }: { children: string }) {
  const cut = children.lastIndexOf(" ") + 1;
  return (
    <>
      {children.slice(0, cut)}
      <b className="keep-together">
        {children.slice(cut)}
        <SmallArrow />
      </b>
    </>
  );
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

/** The number in front of the title of a step. */
export function StepNumber({ children }: { children: number }) {
  return (
    <>
      <b className="step-number" aria-hidden>
        {children}
      </b>{" "}
    </>
  );
}

/** Tool names keep their own direction inside an Arabic sentence. */
export function ToolNames({ names, rtl }: { names: string[]; rtl: boolean }) {
  return names.map((name, i) => (
    <Fragment key={name}>
      {i > 0 && (rtl ? "، " : ", ")}
      <bdi>{i === 0 ? <b>{name}</b> : name}</bdi>
    </Fragment>
  ));
}

/** Text with **strong** parts. */
export function Emphasis({ children }: { children: string }) {
  return children.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

export function Questions({ rows }: { rows: { question: string; answer: string }[] }) {
  return (
    <div>
      {rows.map((row) => (
        <details key={row.question}>
          <summary>
            {row.question}
            <Plus />
          </summary>
          <p>{row.answer}</p>
        </details>
      ))}
    </div>
  );
}

export async function Breadcrumb({ parent, title }: { parent: { label: string; path: string }; title: string }) {
  const { lang, t } = await getContent();
  return (
    <nav className="breadcrumb" aria-label={t.ui.breadcrumb}>
      <ol>
        <li>
          <Link href={to(lang)}>{t.ui.home}</Link>
        </li>
        <li>
          <Link href={to(lang, parent.path)}>{parent.label}</Link>
        </li>
        <li aria-current="page">{title}</li>
      </ol>
    </nav>
  );
}

export function MailLink() {
  return (
    <a href={`mailto:${brand.email}`}>
      <bdi>{brand.email}</bdi>
    </a>
  );
}
