import { ImageResponse } from "next/og";

// Satori can't read CSS variables, so the brand colours from globals.css are inlined.
const BRAND_PRIMARY = "#2348d8";
const BRAND_ON_PRIMARY = "#ffffff";

/**
 * The app icon: the white feather from the Pdfly wordmark on the brand blue.
 * The glyph covers the centre ~55%, so it stays inside the maskable safe zone.
 */
export function brandIcon(size: number) {
  const glyph = Math.round(size * 0.56);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_PRIMARY,
        }}
      >
        {/* Lucide "feather" paths, matching the icon in BrandLogo. */}
        <svg
          width={glyph}
          height={glyph}
          viewBox="0 0 24 24"
          fill="none"
          stroke={BRAND_ON_PRIMARY}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" />
          <path d="M16 8 2 22" />
          <path d="M17.5 15H9" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
