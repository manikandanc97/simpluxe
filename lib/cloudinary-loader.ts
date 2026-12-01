"use client";

import type { ImageLoaderProps } from "next/image";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "drdl4pdnx";

export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("/")) {
    return src;
  }

  const url = new URL(src);
  const uploadPath = `/${cloudName}/image/upload/`;

  if (url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(uploadPath)) {
    throw new Error("Cloudinary loader received an unsupported image URL.");
  }

  const optimization = `f_auto/q_${quality ?? "auto:eco"}`;
  const existingFill = /\/c_fill,w_(\d+),h_(\d+)([^/]*)\/f_[^/]+\/q_[^/]+\//.exec(url.pathname);

  if (existingFill) {
    const baseW = Number(existingFill[1]);
    const baseH = Number(existingFill[2]);
    const scaledW = Math.min(width, baseW);
    const scaledH = Math.round((baseH * scaledW) / baseW);
    url.pathname = url.pathname.replace(
      existingFill[0],
      `/c_fill,w_${scaledW},h_${scaledH}${existingFill[3]}/${optimization}/`
    );
    return url.toString();
  }

  const resize = `c_limit,w_${width}`;
  url.pathname = url.pathname.replace(uploadPath, `${uploadPath}${resize}/${optimization}/`);
  return url.toString();
}
