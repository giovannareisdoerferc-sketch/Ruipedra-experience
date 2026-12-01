import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, localeLabels, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { materials } from "@/content/materials";
import { SITE_URL, ROBOTS_INDEX } from "@/lib/site";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#1d1c1a",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.homeTitle, template: `%s — RUIPEDRA` },
    description: dict.meta.homeDescription,
    applicationName: dict.meta.siteName,
    robots: ROBOTS_INDEX ? undefined : { index: false, follow: false },
    openGraph: {
      siteName: dict.meta.siteName,
      locale: localeLabels[locale].og,
      type: "website",
      images: [{ url: "/images/hero/hero-facade.webp", width: 2400, height: 1800 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const materialNames = Object.fromEntries(materials.map((m) => [m.slug, m.name]));

  return (
    <html
      lang={localeLabels[locale].htmlLang}
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 bg-charcoal px-4 py-3 text-sm text-ivory focus:translate-y-0"
        >
          {dict.common.skipToContent}
        </a>
        <Header locale={locale} nav={dict.nav} common={dict.common} materialNames={materialNames} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
