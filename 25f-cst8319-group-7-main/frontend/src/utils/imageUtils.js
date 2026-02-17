/**
 * Resolve listing image path so it loads from the backend.
 * Backend serves uploaded images at /api/files/images/listings/{filename}
 */
const DEFAULT_IMAGE = "/images/listings/default.svg";

export function getListingImageUrl(path) {
  if (!path || typeof path !== "string") return DEFAULT_IMAGE;
  const trimmed = path.trim().replace(/\\/g, "/");
  if (!trimmed) return DEFAULT_IMAGE;
  // Already a full URL (e.g. external/MinIO) - use as-is
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  // Default placeholder - serve from frontend public
  if (/default\.(svg|jpg|jpeg|png)$/i.test(trimmed)) return trimmed.startsWith("/") ? trimmed : "/" + trimmed;
  // Paths like /images/listings/xyz.jpg or images/listings/xyz.jpg → backend at /api/files/images/listings/xyz.jpg
  const normalized = trimmed.startsWith("/") ? trimmed : "/" + trimmed;
  if (normalized.startsWith("/images/listings/")) {
    return "/api/files" + normalized;
  }
  // Backend still serves at /api/files/images/listings/{filename}
  if (normalized.startsWith("/api/files/")) return normalized;
  return "/api/files/images/listings/" + trimmed.split("/").pop();
}

export { DEFAULT_IMAGE };
