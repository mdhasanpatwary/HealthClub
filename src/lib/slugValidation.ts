/**
 * Fast slug validation for dynamic content routes (doctors, partners, blogs, shop products).
 * Instantly drops malicious scanner probes, file extensions (.php, .env, .sql),
 * and exploit characters before touching the database or allocating Serverless compute.
 */
export function isMalformedSlug(slug: string): boolean {
  if (!slug || typeof slug !== "string" || slug.length > 150) {
    return true;
  }

  // Reject file extensions, traversal, and script injection characters
  return (
    slug.includes(".") ||
    slug.includes(";") ||
    slug.includes(":") ||
    slug.includes("<") ||
    slug.includes(">") ||
    slug.includes('"') ||
    slug.includes("'") ||
    slug.includes("\\") ||
    slug.includes("/") ||
    slug.includes("%") ||
    slug.includes("?")
  );
}

