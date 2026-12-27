"use client";

import { useState } from "react";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import { ThemeImage } from "@/components/ui/theme-image";
import { WORK_VIEW_COPY } from "@/lib/data/projects";
import { type ProjectGalleryImage } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectGalleryPreviewProps {
  name: string;
  images: readonly ProjectGalleryImage[];
  priority?: boolean;
}

export function ProjectGalleryPreview({
  name,
  images,
  priority = false,
}: ProjectGalleryPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  if (!activeImage) {
    return null;
  }

  return (
    <div className="flex w-full flex-col bg-slate-50">
      <div
        className="relative w-full overflow-hidden bg-slate-50"
        style={{ aspectRatio: `${activeImage.width} / ${activeImage.height}` }}
      >
        <ThemeImage
          src={cloudinaryImageUrl(activeImage)}
          alt={WORK_VIEW_COPY.screenAlt(name, activeImage.label)}
          fill
          priority={priority && activeIndex === 0}
          sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) 46vw, 384px"
          variant="window"
          className="object-contain object-center select-none"
        />
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label={WORK_VIEW_COPY.screensGroupLabel(name)}
          className="flex flex-wrap items-center justify-center gap-1.5 border-t border-surface-elevated bg-white px-3 py-2"
        >
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={image.publicId}
                type="button"
                aria-pressed={isActive}
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex(index);
                }}
                className={cn(
                  "rounded-full px-2.5 py-1 text-2xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary",
                  isActive
                    ? "bg-primary text-white"
                    : "bg-surface-elevated text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {image.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
