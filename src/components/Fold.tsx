"use client";

import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { usePhone } from "@/lib/usePhone";
import { Plus } from "./icons";

const FoldContext = createContext<{ open: boolean; toggle: () => void }>({ open: false, toggle: () => {} });

/**
 * On a phone, shows only its first lines until its title is pressed. On a larger screen everything shows.
 * With an `id`, it also opens when the address points at it.
 */
export function Fold({ as: Tag = "div", id, className, children }: { as?: "div" | "article"; id?: string; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    const openIfNamed = () => {
      if (window.location.hash === `#${id}`) setOpen(true);
    };
    openIfNamed();
    window.addEventListener("hashchange", openIfNamed);
    return () => window.removeEventListener("hashchange", openIfNamed);
  }, [id]);

  return (
    <Tag id={id} className={`${className} fold ${open ? "is-open" : ""}`.trim()}>
      <FoldContext value={{ open, toggle: () => setOpen(!open) }}>{children}</FoldContext>
    </Tag>
  );
}

/** The title of a fold. It is a button on a phone only. */
export function FoldButton({ children }: { children: ReactNode }) {
  const { open, toggle } = use(FoldContext);
  const phone = usePhone();
  return (
    <button type="button" className="fold-button" tabIndex={phone ? 0 : -1} aria-expanded={phone ? open : undefined} onClick={toggle}>
      {children}
      <Plus />
    </button>
  );
}
