"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The opening picture. The five cards start loose, line up once most of the picture is in view,
 * and play again when they are pressed.
 */
export default function HeroArt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const picture = ref.current;
    if (!picture) return;
    let observer: IntersectionObserver | undefined;
    const wait = calm() ? 0 : round === 0 ? 900 : 700;
    const timer = window.setTimeout(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          const needed = Math.min(entry.boundingClientRect.height, window.innerHeight) * 0.6;
          if (entry.intersectionRect.height < needed - 1) return;
          setJoined(true);
          observer?.disconnect();
        },
        { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
      );
      observer.observe(picture);
    }, wait);
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [round]);

  return (
    <div
      ref={ref}
      className={joined ? "hero-art is-joined" : "hero-art"}
      onClick={() => {
        if (calm()) return;
        setJoined(false);
        setRound(round + 1);
      }}
    >
      {children}
    </div>
  );
}
