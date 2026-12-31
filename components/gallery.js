// Gallery page photos, managed in the Django admin.
// The markup is the same as in content/gallery.html.
import { esc, fromBackend } from "@/components/backend";

/** Slots for content/gallery.html: the photo tiles and the "29 photos" text. */
export async function gallerySlots() {
  const photos = (await fromBackend("gallery"))?.photos;
  if (!photos?.length) return {};
  const tiles = photos.map((p, i) => {
    const caption = esc(p.caption);
    return `<button type="button" class="gl-item" data-cat="${esc(p.category)}" data-i="${i}" data-full="${esc(p.image)}" aria-label="Open photo: ${caption}"><img src="${esc(p.thumb)}" width="${p.width}" height="${p.height}" alt="${caption}" loading="lazy"><span class="gl-cap">${caption}</span></button>`;
  });
  return {
    "gallery-count": `${photos.length} photo${photos.length === 1 ? "" : "s"}`,
    "gallery-photos": tiles.join("\n        "),
  };
}
