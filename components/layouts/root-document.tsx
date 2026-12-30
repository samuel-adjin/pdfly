import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { ServiceWorkerRegistration } from "@/components/shared/service-worker-registration";
import type { Locale } from "@/lib/i18n/config";
import { LocaleProvider } from "@/lib/i18n/locale-provider";
import { THEME_INIT_SCRIPT } from "./theme-script";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Geist has no Devanagari; only Hindi pages use this, and it isn't preloaded elsewhere.
const devanagari = Noto_Sans_Devanagari({ variable: "--font-devanagari", subsets: ["devanagari"], preload: false });

/** The <html> shell shared by every root layout, in the page's language. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const fonts = [geistSans.variable, geistMono.variable, locale === "hi" ? devanagari.variable : ""].join(" ");
  return (
    <html
      lang={locale}
      className={`${fonts} h-full antialiased`}
      // The theme script sets the class before hydration.
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the App Router root layout shell, where <head> is correct. */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
