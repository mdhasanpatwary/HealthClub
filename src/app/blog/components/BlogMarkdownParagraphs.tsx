import React from "react";
import Link from "next/link";

interface BlogMarkdownParagraphsProps {
  paragraphs: string[];
}

function renderFormattedText(text: string): React.ReactNode[] {
  if (!text) return [];

  // Local regex instance to strictly prevent stateful /g lastIndex pollution
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      // Markdown link: [label](href)
      const label = match[2];
      const href = match[3];
      parts.push(
        <Link
          key={`link-${href}-${match.index}`}
          href={href}
          prefetch={false}
          className="font-semibold text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors"
        >
          {label}
        </Link>
      );
    } else if (match[4]) {
      // Bold text: **bold**
      parts.push(
        <strong
          key={`bold-${match.index}`}
          className="font-semibold text-foreground"
        >
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      // Italic text: *italic*
      parts.push(
        <em key={`italic-${match.index}`} className="italic">
          {match[5]}
        </em>
      );
    } else if (match[6]) {
      // Inline code: `code`
      parts.push(
        <code
          key={`code-${match.index}`}
          className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary"
        >
          {match[6]}
        </code>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
}

export function BlogMarkdownParagraphs({
  paragraphs,
}: BlogMarkdownParagraphsProps) {
  if (!paragraphs || paragraphs.length === 0) return null;

  return (
    <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
      {paragraphs.map((rawP, idx) => {
        // Strip markdown heading hashes (#, ##, ###) and table markers (|) if present
        const cleanParagraph = rawP
          .replace(/^#{1,4}\s+/gm, "")
          .replace(/^[|: \-]+$/gm, "")
          .trim();

        if (!cleanParagraph) return null;

        // Split by newlines if paragraph contains multi-line text
        const lines = cleanParagraph.split(/\n\s*\n/).filter(Boolean);

        return (
          <React.Fragment key={idx}>
            {lines.map((line, lIdx) => (
              <p key={`${idx}-${lIdx}`} className="leading-relaxed">
                {renderFormattedText(line.trim())}
              </p>
            ))}
          </React.Fragment>
        );
      })}
    </div>
  );
}
