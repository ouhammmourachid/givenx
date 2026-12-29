import { NextResponse, type NextRequest } from "next/server";
import { defaultLanguage, isLang, paths } from "@/content/site";
import { splitPath, to } from "@/lib/links";

const known = new Set(paths);

/** The first language of the browser that the site speaks. */
function preferredLanguage(request: NextRequest) {
  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => {
      const [tag, weight] = entry.trim().split(";q=");
      return { code: tag.slice(0, 2).toLowerCase(), weight: weight ? Number(weight) : 1 };
    })
    .sort((a, b) => b.weight - a.weight)
    .map(({ code }) => code);
  return accepted.find(isLang) ?? defaultLanguage;
}

/** Gives every address its language, and answers addresses that don't exist with a 404. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { lang, path } = splitPath(url.pathname);
  if (!lang) {
    url.pathname = to(preferredLanguage(request), path === "/" ? "" : path);
    return NextResponse.redirect(url);
  }
  if (!known.has(path)) {
    url.pathname = to(lang, "/missing");
    return NextResponse.rewrite(url, { status: 404 });
  }
}

export const config = {
  // not the files of the framework, nor pictures and other files with an extension
  matcher: "/((?!_next|.*\\..*).*)",
};
