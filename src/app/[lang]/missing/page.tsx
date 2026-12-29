import type { Metadata } from "next";
import NotFoundNotice from "@/components/NotFoundNotice";
import { getContent } from "@/content";

/** What an address that the site doesn't know shows. The proxy sends it here, with the status 404. */
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getContent();
  return { title: t.notFound.title, robots: { index: false } };
}

export default NotFoundNotice;
