import { Feather } from "lucide-react";

type BrandLogoProps = {
  size?: "md" | "sm";
};

/** Pdfly wordmark: a feather tile plus "Pdf" with an accented "ly". */
export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const isSmall = size === "sm";
  return (
    <span className="inline-flex items-center gap-2 leading-none">
      <span
        aria-hidden="true"
        className={`grid place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm ${isSmall ? "size-6" : "size-8"}`}
      >
        <Feather className={isSmall ? "size-3.5" : "size-[18px]"} strokeWidth={2} />
      </span>
      <span className={`font-bold tracking-[-0.04em] text-foreground ${isSmall ? "text-base" : "text-xl"}`}>
        Pdf<span className="text-primary">ly</span>
      </span>
    </span>
  );
}
