"use client";

import { useSyncExternalStore } from "react";

const query = "(max-width: 719px)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** True on a phone, where services fold and lines of cards slide sideways. Same width as in the stylesheets. */
export const usePhone = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
