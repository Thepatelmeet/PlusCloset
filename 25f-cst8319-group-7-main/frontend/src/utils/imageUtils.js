/**
 * Resolve listing image path.
 *
 * Strategy (fastest first):
 *  1. Full external URL (MinIO / S3) → use as-is
 *  2. Path starts with /images/listings/ → serve directly from Vite public folder
 *     (files live in frontend/public/images/listings/ so Vite serves them at /images/listings/*)
 *  3. Already an /api/files/ path → use as-is
 *  4. Bare filename → /images/listings/{filename}
 *  5. Fallback → default placeholder
 */
const DEFAULT_IMAGE = "/images/listings/default.svg";

export function getListingImageUrl(path) {
  if (!path || typeof path !== "string") return DEFAULT_IMAGE;
  const trimmed = path.trim().replace(/\\/g, "/");
  if (!trimmed) return DEFAULT_IMAGE;

  // 1. Full external URL (MinIO / AWS S3 / CDN)
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;

  // 2. Default placeholder — serve from public folder
  if (/default\.(svg|jpg|jpeg|png)$/i.test(trimmed)) {
    return trimmed.startsWith("/") ? trimmed : "/" + trimmed;
  }

  const normalized = trimmed.startsWith("/") ? trimmed : "/" + trimmed;

  // 3. Path like /images/listings/uuid.jpg → serve directly from Vite public (fastest, no proxy)
  if (normalized.startsWith("/images/listings/")) {
    return normalized; // Vite serves frontend/public/* at /*
  }

  // 4. Already an /api/files/ path
  if (normalized.startsWith("/api/files/")) return normalized;

  // 5. Bare filename → public folder
  const filename = trimmed.split("/").pop();
  return "/images/listings/" + filename;
}

/**
 * Safe onError handler for <img> tags.
 * Prevents infinite loop if DEFAULT_IMAGE itself fails to load.
 * Usage: <img onError={imgOnError} ... />
 */
export function imgOnError(e) {
  if (!e.currentTarget.dataset.errored) {
    e.currentTarget.dataset.errored = "1";
    e.currentTarget.src = DEFAULT_IMAGE;
  }
}

export { DEFAULT_IMAGE };
