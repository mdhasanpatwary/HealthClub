import React from "react";

export interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
  id?: string;
}

/**
 * Universal JSON-LD Schema.org Injector
 * Safely sanitizes markup against XSS while ensuring compliant
 * structured data injection for Google Search & Discover indexers.
 */
export default function JsonLd({ data, id }: JsonLdProps) {
  let normalizedData = data;

  if (Array.isArray(data)) {
    // When multiple schema entities are passed as an array, wrap them in a standard
    // Schema.org @graph root object. This prevents SEMrush/Google "top-level array"
    // syntax/parsing errors while preserving all structured knowledge graph entities.
    normalizedData = {
      "@context": "https://schema.org",
      "@graph": data.map((item) => {
        if (item && typeof item === "object" && "@context" in item) {
          const rest = { ...(item as Record<string, unknown>) };
          delete rest["@context"];
          return rest;
        }
        return item;
      }),
    };
  }

  const sanitizedJson = JSON.stringify(normalizedData).replace(/</g, "\\u003c");

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizedJson }}
      suppressHydrationWarning
    />
  );
}
