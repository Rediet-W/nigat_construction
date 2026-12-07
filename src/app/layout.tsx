import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Noto_Sans_Ethiopic } from "next/font/google";
import type { ReactNode } from "react";

import { ScrollAnimations } from "@/components/effects/ScrollAnimations";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader } from "@/components/layout/Preloader";
import { BackToTop } from "@/components/ui/BackToTop";
import { MEDIA } from "@/constants/media";
import { SITE } from "@/constants/site";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getDictionary, getLocale } from "@/i18n/server";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/** Headings, buttons, menu and labels: a sturdier face with an industrial feel. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/** Amharic (Ge'ez script) glyphs, which Inter and Archivo do not include. */
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: SITE.name, template: `%s - ${SITE.name}` },
    description: t.meta.description,
    authors: [{ name: SITE.legalName }],
    creator: SITE.legalName,
    publisher: SITE.legalName,
    icons: { icon: "/images/favicon.png" },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: SITE.name,
      description: t.meta.description,
      locale: locale === "am" ? "am_ET" : "en_US",
      images: [{ url: MEDIA.shareImage, width: 1200, height: 630, alt: t.images.share }],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.name,
      description: t.meta.description,
      images: [MEDIA.shareImage],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <html lang={locale} className={`${inter.variable} ${archivo.variable} ${ethiopic.variable}`} suppressHydrationWarning>
      <head>
        {/* Flags JS availability before first paint so scroll-reveal content can start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <I18nProvider locale={locale} dict={dict}>
          <Preloader />
          <Header />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <SmoothScroll />
          <ScrollAnimations />
        </I18nProvider>
      </body>
    </html>
  );
}
