"use client";

import { useSyncExternalStore } from "react";
import { emptyRequest, type ContactRequest } from "./request";

/** `done` says how the request left: "email" opened the visitor's email app, "site" sent it. */
export type Draft = ContactRequest & { step: 1 | 2 | 3; done: false | "email" | "site" };

const empty: Draft = { ...emptyRequest, step: 1, done: false };

/* Kept in memory only, so that the answers survive a change of page or language and are gone when the tab closes. */
let draft = empty;
const listeners = new Set<() => void>();

export function updateDraft(change: Partial<Draft>) {
  draft = { ...draft, ...change };
  listeners.forEach((listener) => listener());
}

export const readDraft = () => draft;
export const clearDraft = () => updateDraft(empty);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useDraft = () =>
  useSyncExternalStore(
    subscribe,
    () => draft,
    () => empty,
  );
