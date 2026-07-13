/**
 * Supabase-ready data layer (stub).
 *
 * Today every section reads from typed local files in /data. This module is the
 * single seam where you swap local data for Supabase without touching any UI:
 * give each `getX()` a Supabase query and the sections keep working unchanged.
 *
 * Example (when ready):
 *   import { createClient } from "@supabase/supabase-js";
 *   const supabase = createClient(URL, ANON_KEY);
 *   export async function getGallery() {
 *     const { data } = await supabase.from("gallery").select("*").order("order");
 *     return data ?? galleryItems;
 *   }
 */
import { galleryItems } from "@/data/gallery";
import { testimonials } from "@/data/testimonials";
import { places } from "@/data/places";

export async function getGallery() {
  return galleryItems;
}

export async function getTestimonials() {
  return testimonials;
}

export async function getPlaces() {
  return places;
}
