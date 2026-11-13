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
  const sanitizedJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizedJson }}
      suppressHydrationWarning
    />
  );
}
