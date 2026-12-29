"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import type { Dictionary } from "@/content";
import { brand, industrySlugs, isTopic, type IndustrySlug, type Lang, type Topic } from "@/content/site";
import { to } from "@/lib/links";
import { missingFields, type ContactRequest, type Field, type SendRequest } from "@/lib/request";
import { clearDraft, readDraft, updateDraft, useDraft, type Draft } from "@/lib/useDraft";
import Glyph from "./drawings/Glyph";
import { Tick } from "./drawings/marks";
import Assembles from "./Assembles";
import { Chevron } from "./icons";

type Words = Dictionary["contact"];
type Names = { topics: Record<Topic, string>; sectors: Record<IndustrySlug, string> };

/** Puts elements in place of the {name} parts of a sentence. */
const fill = (sentence: string, values: Record<string, ReactNode>) =>
  sentence.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? <bdi key={part}>{values[part]}</bdi> : part));

const sectorName = (request: ContactRequest, words: Words, names: Names) =>
  request.sector === "other" || request.sector === "" ? words.company.other : names.sectors[request.sector];

/** The request as an email, ready for the visitor's own email app. */
function mailAddress(request: ContactRequest, words: Words, names: Names) {
  const { labels, subject, colon } = words.mail;
  const lines: [string, string][] = [
    [labels.about, request.topic ? names.topics[request.topic] : ""],
    [labels.situation, request.situations.map((i) => words.situation.options[i]).join(" / ")],
    [labels.more, request.more.trim()],
    [labels.company, request.company.trim()],
    [labels.sector, sectorName(request, words, names)],
    [labels.name, request.name.trim()],
    [labels.email, request.email.trim()],
    [labels.phone, request.phone.trim()],
  ];
  const body = lines
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}${colon}${value}`)
    .join("\r\n");
  const title = `${subject}${colon}${request.company.trim()}`;
  return `mailto:${brand.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

/** The form in three steps. With `send` it sends the request itself; without, it opens the visitor's email app. */
export default function ContactForm({ lang, words, names, send }: { lang: Lang; words: Words; names: Names; send?: SendRequest }) {
  const draft = useDraft();
  const [errors, setErrors] = useState<Field[]>([]);
  const [failed, setFailed] = useState(false);
  const [sending, startSending] = useTransition();
  const root = useRef<HTMLDivElement>(null);
  const focusNext = useRef("");

  // the address names what the visitor was reading, and an industry is also their sector
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("about") ?? "";
    if (!isTopic(topic) || readDraft().done) return;
    const sector = industrySlugs.find((slug) => topic === `industries/${slug}`);
    updateDraft(sector && !readDraft().sector ? { topic, sector } : { topic });
  }, []);

  // a finished request is cleared when the visitor leaves the page
  useEffect(
    () => () => {
      if (readDraft().done) clearDraft();
    },
    [],
  );

  useEffect(() => {
    if (!focusNext.current) return;
    root.current?.querySelector<HTMLElement>(focusNext.current)?.focus();
    focusNext.current = "";
  });

  const goTo = (change: Partial<Draft>, focus = "h2") => {
    setErrors([]);
    setFailed(false);
    focusNext.current = focus;
    updateDraft(change);
  };

  const removeTopic = () => {
    window.history.replaceState(null, "", window.location.pathname);
    goTo({ topic: undefined });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const missing = missingFields(draft.step, draft);
    if (missing.length) {
      setErrors(missing);
      focusNext.current = `[name="${missing[0]}"]`;
      return;
    }
    if (draft.step < 3) {
      goTo({ step: draft.step === 1 ? 2 : 3 });
      window.scrollTo(0, 0);
      return;
    }
    if (!send) {
      window.location.href = mailAddress(draft, words, names);
      goTo({ done: "email" }, "h1");
      window.scrollTo(0, 0);
      return;
    }
    setFailed(false);
    startSending(async () => {
      const result = await send(lang, draft).catch(() => "failed" as const);
      if (result === "failed") return setFailed(true);
      goTo({ done: "site" }, "h1");
      window.scrollTo(0, 0);
    });
  };

  return (
    <div ref={root} className="contact-main">
      {draft.done ? (
        <Done lang={lang} draft={draft} words={words} names={names} />
      ) : (
        <>
          <h1>{words.title}</h1>
          <p className="lead">{words.lead}</p>
          <form className="contact-form" noValidate onSubmit={submit}>
            <Progress step={draft.step} words={words} />
            {draft.topic && (
              <p className="form-topic">
                {words.about}
                {words.mail.colon}
                <strong>{names.topics[draft.topic]}</strong>{" "}
                <button type="button" className="text-button" onClick={removeTopic}>
                  {words.remove}
                </button>
              </p>
            )}
            {draft.step === 1 && <Situation draft={draft} words={words} errors={errors} />}
            {draft.step === 2 && <Company draft={draft} words={words} names={names} errors={errors} />}
            {draft.step === 3 && <Reply draft={draft} words={words} errors={errors} />}
            {failed && (
              <p className="form-error" role="alert">
                {words.mail.error} <a href={mailAddress(draft, words, names)}>{brand.email}</a>
              </p>
            )}
            <div className="form-actions">
              <button type="submit" className="btn" disabled={sending}>
                {draft.step < 3 ? words.next : sending ? words.mail.sending : send ? words.send : words.mail.button}
              </button>
              {draft.step > 1 && (
                <button type="button" className="text-button" onClick={() => goTo({ step: draft.step === 3 ? 2 : 1 })}>
                  {words.back}
                </button>
              )}
            </div>
            {draft.step === 3 && !send && <p className="fine-print form-hint">{words.mail.hint}</p>}
          </form>
        </>
      )}
    </div>
  );
}

type StepProps = { draft: Draft; words: Words; errors: Field[] };

function Progress({ step, words }: { step: number; words: Words }) {
  return (
    <p className="form-step">
      <span>{words.step.replace("{n}", String(step))}</span>
      <i className="form-progress" aria-hidden>
        {[1, 2, 3].map((n) => (
          <b key={n} className={n <= step ? "is-done" : undefined} />
        ))}
      </i>
    </p>
  );
}

function ErrorText({ field, errors, children }: { field: Field; errors: Field[]; children: ReactNode }) {
  return (
    errors.includes(field) && (
      <p className="form-error" id={`error-${field}`}>
        {children}
      </p>
    )
  );
}

/** What a field needs to say when it is missing. */
const invalid = (field: Field, errors: Field[]) =>
  errors.includes(field) ? { "aria-invalid": true, "aria-describedby": `error-${field}` } : {};

function Situation({ draft, words, errors }: StepProps) {
  const { title, hint, options, more, optional, error } = words.situation;
  const toggle = (i: number) =>
    updateDraft({ situations: draft.situations.includes(i) ? draft.situations.filter((n) => n !== i) : [...draft.situations, i].sort() });
  return (
    <>
      <h2 tabIndex={-1}>{title}</h2>
      <fieldset className="form-options" aria-describedby={errors.includes("situations") ? "error-situations" : undefined}>
        <legend>{hint}</legend>
        {options.map((option, i) => (
          <label key={option} className="form-option">
            <input type="checkbox" name="situations" checked={draft.situations.includes(i)} onChange={() => toggle(i)} />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <ErrorText field="situations" errors={errors}>
        {error}
      </ErrorText>
      <div className="form-field">
        <label htmlFor="more">
          {more} <em>({optional})</em>
        </label>
        <textarea id="more" name="more" rows={3} maxLength={2000} value={draft.more} onChange={(event) => updateDraft({ more: event.target.value })} />
      </div>
    </>
  );
}

function TextField({
  field,
  label,
  optional,
  type = "text",
  autoComplete,
  draft,
  errors,
  error,
}: {
  field: "company" | "name" | "email" | "phone";
  label: string;
  optional?: string;
  type?: "text" | "email" | "tel";
  autoComplete: string;
  draft: Draft;
  errors: Field[];
  error?: string;
}) {
  return (
    <div className="form-field">
      <label htmlFor={field}>
        {label}
        {optional && <em> ({optional})</em>}
      </label>
      <input
        id={field}
        name={field}
        type={type}
        autoComplete={autoComplete}
        dir={type === "text" ? undefined : "ltr"}
        value={draft[field]}
        onChange={(event) => updateDraft({ [field]: event.target.value })}
        {...(field !== "phone" && invalid(field, errors))}
      />
      {field !== "phone" && (
        <ErrorText field={field} errors={errors}>
          {error}
        </ErrorText>
      )}
    </div>
  );
}

function Company({ draft, words, names, errors }: StepProps & { names: Names }) {
  const { title, company, sector, pick, other, companyError, sectorError } = words.company;
  return (
    <>
      <h2 tabIndex={-1}>{title}</h2>
      <TextField field="company" label={company} autoComplete="organization" draft={draft} errors={errors} error={companyError} />
      <div className="form-field">
        <label htmlFor="sector">{sector}</label>
        <div className="select-box">
          <select
            id="sector"
            name="sector"
            value={draft.sector}
            onChange={(event) => updateDraft({ sector: event.target.value as Draft["sector"] })}
            {...invalid("sector", errors)}
          >
            <option value="">{pick}</option>
            {industrySlugs.map((slug) => (
              <option key={slug} value={slug}>
                {names.sectors[slug]}
              </option>
            ))}
            <option value="other">{other}</option>
          </select>
          <Chevron />
        </div>
        <ErrorText field="sector" errors={errors}>
          {sectorError}
        </ErrorText>
      </div>
    </>
  );
}

function Reply({ draft, words, errors }: StepProps) {
  const { title, name, email, phone, consent, nameError, emailError, consentError } = words.reply;
  return (
    <>
      <h2 tabIndex={-1}>{title}</h2>
      <TextField field="name" label={name} autoComplete="name" draft={draft} errors={errors} error={nameError} />
      <TextField field="email" label={email} type="email" autoComplete="email" draft={draft} errors={errors} error={emailError} />
      <TextField field="phone" label={phone} type="tel" autoComplete="tel" optional={words.situation.optional} draft={draft} errors={errors} />
      <label className="form-option is-consent">
        <input
          type="checkbox"
          name="consent"
          checked={draft.consent}
          onChange={(event) => updateDraft({ consent: event.target.checked })}
          {...invalid("consent", errors)}
        />
        <span>{consent}</span>
      </label>
      <ErrorText field="consent" errors={errors}>
        {consentError}
      </ErrorText>
    </>
  );
}

function Done({ lang, draft, words, names }: { lang: Lang; draft: Draft; words: Words; names: Names }) {
  const byEmail = draft.done === "email";
  const { title, text } = byEmail ? words.mail.done : words.done;
  const summary = [
    ...(draft.topic ? [names.topics[draft.topic]] : []),
    ...draft.situations.map((i) => words.situation.options[i]),
    ...(draft.more.trim() ? [draft.more.trim()] : []),
  ];
  return (
    <>
      <Assembles className="contact-done">
        <Glyph solution="managed-services" mode="assembles" />
      </Assembles>
      <h1 tabIndex={-1}>{fill(title, { name: draft.name.trim() })}</h1>
      <p className="lead">{fill(text, { email: draft.email.trim() })}</p>
      <h2>{words.done.summary}</h2>
      <ul className="form-summary tick-list">
        {summary.map((line) => (
          <li key={line}>
            <Tick />
            <span>{line}</span>
          </li>
        ))}
        <li>
          <Tick />
          <span>
            <bdi>{draft.company.trim()}</bdi>, {sectorName(draft, words, names)}
          </span>
        </li>
      </ul>
      {byEmail && (
        <p className="fine-print">
          {words.mail.done.nothing} <bdi>{brand.email}</bdi>
        </p>
      )}
      <div className="form-actions">
        {byEmail ? (
          <a className="btn" href={mailAddress(draft, words, names)}>
            {words.mail.done.again}
          </a>
        ) : (
          <Link className="btn" href={to(lang)}>
            {words.done.home}
          </Link>
        )}
        <button type="button" className="text-button" onClick={() => clearDraft()}>
          {words.done.again}
        </button>
      </div>
    </>
  );
}
