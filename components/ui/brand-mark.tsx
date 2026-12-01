import Image, { type ImageProps } from "next/image";
import { COMMON } from "@/lib/data/common";
import { cn } from "@/lib/utils";
import { CLOUDINARY_BRAND_MARK, cloudinaryImageUrl } from "@/lib/cloudinary";

interface BrandMarkProps {
  className?: string;
  loading?: ImageProps["loading"];
}

export function BrandMark({ className, loading }: BrandMarkProps) {
  return (
    <span className={cn("inline-block size-9 shrink-0 overflow-hidden rounded-xl shadow-sm", className)}>
      <Image
        src={cloudinaryImageUrl(CLOUDINARY_BRAND_MARK)}
        alt={COMMON.brand.logoAlt}
        width={CLOUDINARY_BRAND_MARK.width}
        height={CLOUDINARY_BRAND_MARK.height}
        sizes="64px"
        loading={loading}
        className="size-full rounded-xl object-contain"
      />
    </span>
  );
}
