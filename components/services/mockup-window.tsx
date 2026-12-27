import { type ServiceViewData } from "@/lib/data/services";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import { ThemeImage } from "@/components/ui/theme-image";

interface MockupWindowProps {
  service: ServiceViewData;
  isHeroImage?: boolean;
}

export function MockupWindow({ service, isHeroImage }: MockupWindowProps) {
  const { image } = service.mockup;
  const shouldPrioritize = isHeroImage ?? service.id === "websites";

  return (
    <div className="flex items-center justify-center lg:col-span-7">
      <ThemeImage
        key={image.publicId}
        src={cloudinaryImageUrl(image)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1280px) 700px, (min-width: 1024px) 54vw, (min-width: 640px) 92vw, 100vw"
        priority={shouldPrioritize}
        fetchPriority={shouldPrioritize ? "high" : "auto"}
        loading={shouldPrioritize ? "eager" : "lazy"}
        variant="showcase"
        containerClassName="w-full rounded-2xl sm:rounded-3xl shadow-luxury"
        className="h-auto w-full rounded-2xl object-contain sm:rounded-3xl"
      />
    </div>
  );
}
