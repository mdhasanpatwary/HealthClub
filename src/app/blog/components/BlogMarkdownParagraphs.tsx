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

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

function isTableDivider(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && /^\|[\s\-:|]+\|$/.test(trimmed);
}

function renderTable(tableLines: string[], key: string | number) {
  if (tableLines.length < 2) return null;

  const rows = tableLines.map((line) =>
    line
      .trim()
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim())
  );

  const header = rows[0];
  const hasDivider = isTableDivider(tableLines[1]);
  const body = rows.slice(hasDivider ? 2 : 1);

  return (
    <div
      key={key}
      className="my-5 overflow-x-auto rounded-xl border border-border/80 bg-card shadow-2xs"
    >
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        {header && header.length > 0 && (
          <thead className="bg-muted/70 text-foreground font-semibold border-b border-border/70">
            <tr>
              {header.map((col, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 sm:px-4 sm:py-3 whitespace-nowrap text-foreground font-bold"
                >
                  {renderFormattedText(col)}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-border/40 text-foreground/90">
          {body.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="hover:bg-muted/30 transition-colors odd:bg-card even:bg-muted/10"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-3.5 py-2.5 sm:px-4 sm:py-3 align-top leading-snug"
                >
                  {renderFormattedText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderContentBlock(rawContent: string, blockKey: string | number): React.ReactNode {
  const rawLines = rawContent.split("\n");
  const nodes: React.ReactNode[] = [];
  let lineIdx = 0;

  while (lineIdx < rawLines.length) {
    const line = rawLines[lineIdx].trim();

    if (!line) {
      lineIdx++;
      continue;
    }

    // 1. Table Detection (lines starting and ending with |)
    if (isTableRow(line)) {
      const tableLines: string[] = [];
      while (lineIdx < rawLines.length && isTableRow(rawLines[lineIdx])) {
        tableLines.push(rawLines[lineIdx]);
        lineIdx++;
      }
      nodes.push(renderTable(tableLines, `${blockKey}-tbl-${lineIdx}`));
      continue;
    }

    // 2. Headings (## and ###)
    if (/^##\s+/.test(line)) {
      nodes.push(
        <h3
          key={`${blockKey}-h3-${lineIdx}`}
          className="font-heading text-lg sm:text-xl font-bold text-foreground mt-6 mb-2"
        >
          {renderFormattedText(line.replace(/^##\s+/, ""))}
        </h3>
      );
      lineIdx++;
      continue;
    }

    if (/^###\s+/.test(line)) {
      nodes.push(
        <h4
          key={`${blockKey}-h4-${lineIdx}`}
          className="font-heading text-base sm:text-lg font-semibold text-foreground mt-4 mb-1.5"
        >
          {renderFormattedText(line.replace(/^###\s+/, ""))}
        </h4>
      );
      lineIdx++;
      continue;
    }

    // 3. Direct Answer Capsule / BLUF highlight callout box
    if (
      line.startsWith("**সরাসরি উত্তর (BLUF Capsule):**") ||
      line.startsWith("**সরাসরি উত্তর:**") ||
      line.startsWith("**BLUF Capsule:**")
    ) {
      nodes.push(
        <div
          key={`${blockKey}-bluf-${lineIdx}`}
          className="rounded-xl border border-primary/25 bg-primary/5 p-3.5 sm:p-4 my-3 text-foreground leading-relaxed shadow-2xs"
        >
          {renderFormattedText(line)}
        </div>
      );
      lineIdx++;
      continue;
    }

    // 4. Bullet lists (*, -, •)
    if (/^[*•\-]\s+/.test(line)) {
      const listItems: string[] = [];
      while (lineIdx < rawLines.length && /^[*•\-]\s+/.test(rawLines[lineIdx].trim())) {
        listItems.push(rawLines[lineIdx].trim().replace(/^[*•\-]\s+/, ""));
        lineIdx++;
      }
      nodes.push(
        <ul
          key={`${blockKey}-ul-${lineIdx}`}
          className="my-3 space-y-2 text-foreground/90 pl-1"
        >
          {listItems.map((item, itemIdx) => (
            <li key={itemIdx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="text-primary font-bold select-none shrink-0">•</span>
              <span>{renderFormattedText(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // 5. Numbered lists (1., 2., etc.)
    if (/^\d+\.\s+/.test(line)) {
      const listItems: { num: string; text: string }[] = [];
      while (lineIdx < rawLines.length && /^\d+\.\s+/.test(rawLines[lineIdx].trim())) {
        const m = rawLines[lineIdx].trim().match(/^(\d+)\.\s+(.*)$/);
        if (m) {
          listItems.push({ num: m[1], text: m[2] });
        }
        lineIdx++;
      }
      nodes.push(
        <ol
          key={`${blockKey}-ol-${lineIdx}`}
          className="my-3 space-y-2 text-foreground/90 pl-1"
        >
          {listItems.map((item, itemIdx) => (
            <li key={itemIdx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="text-primary font-semibold select-none shrink-0 font-mono text-xs mt-0.5">
                {item.num}.
              </span>
              <span>{renderFormattedText(item.text)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // 6. Regular prose paragraph
    const paraLines: string[] = [];
    while (
      lineIdx < rawLines.length &&
      rawLines[lineIdx].trim() &&
      !isTableRow(rawLines[lineIdx]) &&
      !/^#{2,4}\s+/.test(rawLines[lineIdx].trim()) &&
      !/^[*•\-]\s+/.test(rawLines[lineIdx].trim()) &&
      !/^\d+\.\s+/.test(rawLines[lineIdx].trim()) &&
      !rawLines[lineIdx].trim().startsWith("**সরাসরি উত্তর")
    ) {
      paraLines.push(rawLines[lineIdx].trim());
      lineIdx++;
    }

    if (paraLines.length > 0) {
      nodes.push(
        <p key={`${blockKey}-p-${lineIdx}`} className="leading-relaxed">
          {renderFormattedText(paraLines.join(" "))}
        </p>
      );
    }
  }

  return <>{nodes}</>;
}

export function BlogMarkdownParagraphs({
  paragraphs,
}: BlogMarkdownParagraphsProps) {
  if (!paragraphs || paragraphs.length === 0) return null;

  return (
    <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
      {paragraphs.map((rawP, idx) => (
        <React.Fragment key={idx}>
          {renderContentBlock(rawP, idx)}
        </React.Fragment>
      ))}
    </div>
  );
}
