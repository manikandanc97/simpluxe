const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "drdl4pdnx";
const deliveryBaseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`;

interface CloudinaryAsset {
  publicId: string;
  version?: string;
}

interface CloudinaryDeliveryOptions {
  width: number;
  height?: number;
  crop?: "limit" | "fill";
  gravity?: "north" | "center";
  format?: "auto" | "png";
  quality?: "auto" | "auto:eco";
}

export function cloudinaryImageUrl(
  { publicId, version }: CloudinaryAsset,
  options?: CloudinaryDeliveryOptions
) {
  const normalizedPublicId = publicId.replace(/^\/+/, "");
  const versionSegment = version ? `${version.replace(/^v?/, "v")}/` : "";
  let transformation = "";
  if (options) {
    const crop = options.crop ?? "limit";
    const dimensions = [
      `c_${crop}`,
      `w_${options.width}`,
      options.height ? `h_${options.height}` : null,
      options.gravity ? `g_${options.gravity}` : null,
    ].filter(Boolean).join(",");
    transformation = `${dimensions}/f_${options.format ?? "auto"}/q_${options.quality ?? "auto:eco"}/`;
  }
  return `${deliveryBaseUrl}/${transformation}${versionSegment}${normalizedPublicId}`;
}

const TECH_PUBLIC_ID_OVERRIDES: Record<string, string> = {
  godaddy: "godaddy_uege9k",
  hostinger: "hostinger_znba5r",
  hostingervps: "hostingervps_xdifsu",
  jwt: "jwt_lp0clz",
  oauth: "oauth_iqrb3x",
  supabaseauth: "supabaseauth_yg9rfn",
};

export function cloudinaryTechLogoUrl(slug: string) {
  const publicId = TECH_PUBLIC_ID_OVERRIDES[slug] || slug;
  return cloudinaryImageUrl({ publicId: `simpluxe/tech/${publicId}` });
}
