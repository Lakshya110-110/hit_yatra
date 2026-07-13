/**
 * Cloudinary helper (optional).
 *
 * The whole site works with local assets in /public. When you move media to
 * Cloudinary, set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and reference assets by
 * their public id via `cld(publicId)`. Data files can store either a local
 * path ("/images/x.jpg") or a Cloudinary public id — `resolveMedia` handles both.
 */
const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export function cld(publicId: string, transform = "f_auto,q_auto"): string {
  if (!CLOUD_NAME) return publicId;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transform}/${publicId}`;
}

/**
 * Resolve a media reference from data.
 * - starts with "http" or "/"  → used as-is (local or remote URL)
 * - otherwise                  → treated as a Cloudinary public id
 */
export function resolveMedia(ref: string): string {
  if (!ref) return "";
  if (ref.startsWith("http") || ref.startsWith("/")) return ref;
  return cld(ref);
}
