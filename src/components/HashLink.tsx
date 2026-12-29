"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * A link that may point at a part of the page being read. The browser then follows it by itself,
 * so that the part hears about it and can open, as the services do on a phone.
 */
export default function HashLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const [path, hash] = href.split("#");
  return hash && path === pathname ? <a href={`#${hash}`}>{children}</a> : <Link href={href}>{children}</Link>;
}
