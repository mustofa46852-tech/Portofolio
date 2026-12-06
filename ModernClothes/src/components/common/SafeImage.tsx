import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "../../lib/cn";

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** Hero images must not be lazy loaded (design rules 15.5). */
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
}

/** Image with a layout-preserving fallback when loading fails. Parent controls the aspect ratio. */
export function SafeImage({ src, alt, className, priority = false, width, height, sizes }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={cn("grid h-full w-full place-items-center bg-surface-2 text-muted", className)}>
        <ImageOff size={28} aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
