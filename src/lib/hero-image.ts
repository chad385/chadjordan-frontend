/** A usable hero image is a non-blank string. Generation happens elsewhere. */
export function heroImageUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const url = value.trim();
  return url ? url : null;
}

export const MISSING_HERO_IMAGE_MESSAGE =
  "The article wasn't published because it has no hero image.";

export function isPublishWithoutHeroImage(status: unknown, featuredImageUrl: unknown): boolean {
  return status === "published" && !heroImageUrl(featuredImageUrl);
}
