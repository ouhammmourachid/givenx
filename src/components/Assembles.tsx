"use client";

import { useEffect, useRef, type ComponentProps, type ElementType } from "react";

/** Adds a class when the element first enters the viewport. The drawings inside then come together. */
export default function Assembles<Tag extends ElementType = "div">({ as, className = "", ...rest }: { as?: Tag; className?: string } & Omit<ComponentProps<Tag>, "as" | "className">) {
  const Element: ElementType = as ?? "div";
  const ref = useRef<Element>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add("is-assembled");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Element ref={ref} className={`${className} assembles`.trim()} {...rest} />;
}
