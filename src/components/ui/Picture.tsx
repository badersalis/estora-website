import type { CSSProperties } from "react";
import type { Photo } from "@/content/types";
import { asset } from "@/lib/paths";

interface Props {
  photo: Photo;
  sizes: string;
  /** Defaults to the photo's own alt text; pass "" for decorative images. */
  alt?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Responsive AVIF/WebP image built by scripts/build-photos.mjs, with intrinsic size (no CLS) and a blur placeholder. */
export function Picture({ photo, sizes, alt, priority = false, className, style }: Props) {
  const set = (ext: string) => photo.widths.map((w) => `${asset(photo.base)}-${w}.${ext} ${w}w`).join(", ");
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
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
        style={{ backgroundImage: `url(${photo.blurDataURL})`, backgroundSize: "cover", backgroundPosition: "center", ...style }}
      />
    </picture>
  );
}
