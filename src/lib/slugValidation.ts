/**
 * Fast slug validation for dynamic content routes (doctors, partners, blogs, shop products).
 * Instantly drops malicious scanner probes, file extensions (.php, .env, .sql),
 * and exploit characters before touching the database or allocating Serverless compute.
 */
export function isMalformedSlug(slug: string): boolean {
  if (!slug || typeof slug !== "string" || slug.length > 2000) {
    return true;
  }

  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    return true;
  }

  if (decoded.length > 200) {
    return true;
  }

  // Reject file extensions, traversal, and script injection characters
  return (
    decoded.includes(".") ||
    decoded.includes(";") ||
    decoded.includes(":") ||
    decoded.includes("<") ||
    decoded.includes(">") ||
    decoded.includes('"') ||
    decoded.includes("'") ||
    decoded.includes("\\") ||
    decoded.includes("/") ||
    decoded.includes("?")
  );
}
