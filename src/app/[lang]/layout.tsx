import type { Metadata } from "next";
import { Figtree, Kufam, Noto_Sans_Arabic, Outfit } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getContent } from "@/content";
import { brand, languages, locales } from "@/content/site";
import "../globals.css";

/*
 * The Latin fonts have no fallback of their own: it would come before the Arabic ones and take their letters.
 * The build tool only leaves it out when the list of fallbacks is given, even an empty one.
 */
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], adjustFontFallback: false, fallback: [] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], adjustFontFallback: false, fallback: [] });
const kufam = Kufam({ variable: "--font-kufam", subsets: ["arabic"], preload: false });
const notoArabic = Noto_Sans_Arabic({ variable: "--font-noto-arabic", subsets: ["arabic"], preload: false });
const fonts = [outfit, figtree, kufam, notoArabic].map((font) => font.variable).join(" ");

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getContent();
  return {
    metadataBase: new URL(brand.url),
    title: { default: `GivenX | ${t.ui.position}`, template: "%s | GivenX" },
    description: t.home.lead,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getContent();
  return (
    <html lang={lang} dir={locales[lang].dir} className={fonts}>
      <body>
        <a className="skip-link" href="#main">
          {t.ui.skip}
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
