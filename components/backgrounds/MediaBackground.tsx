import Image from "next/image";
import { resolveMedia } from "@/lib/cloudinary";
import { cn } from "@/lib/cn";

/**
 * The single swap-point between "SVG/CSS scene" and "real media".
 *
 *  - `video`  set → renders an optimized muted looping <video> (with `poster`)
 *  - `image`  set → renders a next/image fill (local, remote or Cloudinary id)
 *  - neither  set → renders `children` (an animated SVG scene fallback)
 *
 * Every hero/section background goes through this, so dropping real Hit Yatra
 * footage in later is a one-line data change — no component edits.
 */
interface MediaBackgroundProps {
  image?: string;
  video?: string;
  poster?: string;
  alt?: string;
  overlayClassName?: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function MediaBackground({
  image,
  video,
  poster,
  alt = "",
  overlayClassName,
  priority = false,
  className,
  children,
}: MediaBackgroundProps) {
  const hasVideo = Boolean(video);
  const hasImage = Boolean(image);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden>
      {hasVideo ? (
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={poster ? resolveMedia(poster) : undefined}
        >
          <source src={resolveMedia(video!)} />
        </video>
      ) : hasImage ? (
        <Image
          src={resolveMedia(image!)}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        children
      )}

      {overlayClassName && <div className={cn("absolute inset-0", overlayClassName)} />}
    </div>
  );
}
