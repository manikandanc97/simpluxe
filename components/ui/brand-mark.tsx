import Image from "next/image";
import { COMMON } from "@/lib/data/common";
import { BRAND_MARK } from "@/lib/data/site";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <Image
      {...BRAND_MARK}
      alt={COMMON.brand.logoAlt}
      unoptimized
      className={cn("size-9 shrink-0 object-contain", className)}
    />
  );
}
