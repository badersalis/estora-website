import type { CSSProperties } from "react";
import { preload } from "react-dom";
import type { Photo } from "@/content/types";
import { asset } from "@/lib/paths";

interface Props {
  photo: Photo;
  sizes: string;
  /** Defaults to the photo's own alt text; pass "" for decorative images. */
  alt?: string;
  priority?: boolean;
  /** Load immediately (in the first viewport) without raising fetch priority or preloading. */
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Responsive AVIF/WebP image built by scripts/build-photos.mjs, with intrinsic size (no CLS) and a blur placeholder. */
export function Picture({ photo, sizes, alt, priority = false, eager = false, className, style }: Props) {
  const set = (ext: string) => photo.widths.map((w) => `${asset(photo.base)}-${w}.${ext} ${w}w`).join(", ");
  // LCP image: let the browser discover it from <head>, before CSS and JS (React hoists the preload).
  if (priority) preload(`${asset(photo.base)}-${photo.widths[0]}.avif`, { as: "image", type: "image/avif", imageSrcSet: set("avif"), imageSizes: sizes, fetchPriority: "high" });
  const fallback = photo.widths.find((w) => w >= 1080) ?? photo.widths[photo.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${asset(photo.base)}-${fallback}.webp`}
        alt={alt ?? photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority || eager ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
        style={{ backgroundImage: `url(${photo.blurDataURL})`, backgroundSize: "cover", backgroundPosition: "center", ...style }}
      />
    </picture>
  );
}
