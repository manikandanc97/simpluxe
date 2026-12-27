import type { COMMON } from "@/lib/data/common";

type ServiceType = typeof COMMON.serviceNames.websites | typeof COMMON.serviceNames.webAppsFilter | typeof COMMON.serviceNames.mobileAppsFilter;

interface ProjectImage {
  publicId: string;
  version: string;
  width: number;
  height: number;
}

export interface ProjectGalleryImage extends ProjectImage {
  label: string;
}

interface ProjectShowcaseImages {
  desktop: ProjectImage;
  mobile: ProjectImage;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  domain: string;
  serviceType: ServiceType;
  category: string;
  businessType: string;
  problem: string;
  solution: string;
  /** Render only when a real, owner-approved outcome is verified. */
  outcome?: string;
  year: string;
  url: string;
  previewImage?: ProjectImage;
  galleryImages?: ProjectGalleryImage[];
  showcaseImages?: ProjectShowcaseImages;
  result: string;
  stack: string[];
}
