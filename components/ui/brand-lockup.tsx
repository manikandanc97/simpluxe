import Image, { type ImageProps } from "next/image";
import { BRAND_LOGO } from "@/lib/data/site";
import { cn } from "@/lib/utils";

interface BrandLockupProps {
  className?: string;
  loading?: ImageProps["loading"];
  size?: "compact" | "default";
}

export function BrandLockup({
  className,
  loading,
  size = "default",
}: BrandLockupProps) {
  return (
    <Image
      {...BRAND_LOGO}
      alt=""
      loading={loading}
      sizes={size === "compact" ? "(max-width: 639px) 135px, 150px" : "(max-width: 639px) 180px, 210px"}
      className={cn(
        "w-auto shrink-0",
        size === "compact" ? "h-9 sm:h-10" : "h-12 sm:h-14",
        className
      )}
    />
  );
}
