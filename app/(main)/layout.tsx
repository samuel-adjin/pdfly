import type { Metadata } from "next";
import { RootDocument } from "@/components/layouts/root-document";
import { baseMetadata } from "@/lib/seo/base-metadata";
import "../globals.css";

const base = baseMetadata();

export const metadata: Metadata = {
  ...base,
  keywords: [
    "free PDF tools",
    "merge PDF",
    "split PDF",
    "compress PDF",
    "edit PDF",
    "sign PDF",
    "PDF to JPG",
    "JPG to PDF",
    "online PDF editor",
    "no sign-up",
  ],
};

/** Root layout for English pages at the site root. */
export default function MainLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
