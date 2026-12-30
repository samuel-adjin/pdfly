import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/env/site";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "./site";

/** Site-wide defaults shared by every root layout. Pages override title, description and URLs. */
export function baseMetadata(): Metadata {
  return {
    metadataBase: getSiteUrl(),
    applicationName: SITE_NAME,
    title: {
      default: `${SITE_NAME} — ${SITE_TAGLINE}`,
      template: `%s · ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
    twitter: { card: "summary_large_image" },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
