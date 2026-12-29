"use client";

import type { ReactNode } from "react";
import { usePhone } from "@/lib/usePhone";
import Assembles from "./Assembles";

/** A line of joined cards. On a phone it slides sideways, and the keyboard can reach it to do so. */
export default function Slider({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const phone = usePhone();
  return (
    <Assembles as="ol" className={`${className} slider`.trim()} aria-label={label} tabIndex={phone ? 0 : undefined}>
      {children}
    </Assembles>
  );
}
