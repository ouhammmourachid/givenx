"use client";

import type { ReactNode } from "react";

/** Goes to a part of the page, and gives its title to the keyboard and to screen readers. */
export default function JumpButton({ target, children }: { target: string; children: ReactNode }) {
  const jump = () => {
    const section = document.getElementById(target);
    const title = section?.querySelector("h2");
    if (!section || !title) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  };
  return (
    <button type="button" onClick={jump}>
      {children}
    </button>
  );
}
