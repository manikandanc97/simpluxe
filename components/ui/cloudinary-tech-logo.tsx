import { cloudinaryTechLogoUrl } from "@/lib/cloudinary";
import { COMMON } from "@/lib/data/common";
import { cn } from "@/lib/utils";
import { ThemeImage } from "@/components/ui/theme-image";

interface CloudinaryTechLogoProps {
  slug: string;
  name: string;
  alt?: string;
  className?: string;
}

export function CloudinaryTechLogo({ slug, name, alt, className }: CloudinaryTechLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs transition-transform duration-300 group-hover:scale-105",
        className
      )}
    >
      <ThemeImage
        src={cloudinaryTechLogoUrl(slug)}
        alt={alt ?? COMMON.brand.techLogoAlt(name)}
        width={128}
        height={128}
        sizes="40px"
        variant="icon"
        containerClassName="size-full"
        className="size-full object-contain"
      />
    </span>
  );
}
