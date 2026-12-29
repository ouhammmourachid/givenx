"use client";

import { useState, type ReactNode } from "react";
import type { SolutionSlug } from "@/content/site";
import { Chevron } from "./icons";

type Group = { title: string; text: string; cards: { slug: SolutionSlug; card: ReactNode }[] };

/** The seven solutions. Choosing a situation keeps the ones that help in full colour. */
export default function SolutionFinder({
  words,
  needs,
  groups,
}: {
  words: { title: string; label: string; any: string; found: string };
  needs: { name: string; solutions: SolutionSlug[] }[];
  groups: Group[];
}) {
  const [choice, setChoice] = useState(-1);
  const matches = needs[choice]?.solutions;
  return (
    <>
      <section className="finder">
        <div className="shell">
          <h1>{words.title}</h1>
          <label className="finder-field">
            <span>{words.label}</span>
            <span className="select-box">
              <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
                <option value={-1}>{words.any}</option>
                {needs.map((need, i) => (
                  <option key={need.name} value={i}>
                    {need.name}
                  </option>
                ))}
              </select>
              <Chevron />
            </span>
          </label>
          <p className="finder-result" role="status">
            {matches && words.found.replace("{n}", String(matches.length))}
          </p>
        </div>
      </section>
      <section className={matches ? "all-solutions is-filtered" : "all-solutions"}>
        <div className="shell">
          {groups.map((group) => (
            <div key={group.title} className="solution-group">
              <div>
                <h2>{group.title}</h2>
                <p>{group.text}</p>
              </div>
              <ul className={group.cards.length === 3 ? "solution-list is-three" : "solution-list"}>
                {group.cards.map(({ slug, card }) => (
                  <li key={slug} className={matches?.includes(slug) ? "is-match" : undefined}>
                    {card}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
