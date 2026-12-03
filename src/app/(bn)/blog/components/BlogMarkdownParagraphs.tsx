import React from "react";
import Link from "next/link";
import { AlertTriangle, AlertCircle, Info, ShieldAlert } from "lucide-react";

interface BlogMarkdownParagraphsProps {
  paragraphs: string[];
}

function renderFormattedText(text: string): React.ReactNode[] {
  if (!text) return [];

  // Decode standard HTML entities if present
  const unescaped = text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

  // Local regex instance to strictly prevent stateful /g lastIndex pollution
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|<br\s*\/?>)/gi;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(unescaped)) !== null) {
    if (match.index > lastIndex) {
      parts.push(unescaped.substring(lastIndex, match.index));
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
      parts.push(<strong key={`bold-${match.index}`} className="font-semibold text-foreground">{match[4]}</strong>);
    } else if (match[5]) {
      parts.push(<em key={`italic-${match.index}`} className="italic">{match[5]}</em>);
    } else if (match[6]) {
      parts.push(<code key={`code-${match.index}`} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary">{match[6]}</code>);
    } else if (match[0].toLowerCase().startsWith("<br")) {
      parts.push(<br key={`br-${match.index}`} />);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < unescaped.length) {
    parts.push(unescaped.substring(lastIndex));
  }

  return parts;
}

function cleanHtmlCell(html: string): string {
  return html
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/<strong>([\s\S]*?)<\/strong>/gi, "**$1**")
    .replace(/<b>([\s\S]*?)<\/b>/gi, "**$1**")
    .replace(/<em>([\s\S]*?)<\/em>/gi, "*$1*")
    .replace(/<i>([\s\S]*?)<\/i>/gi, "*$1*")
    .replace(/<br\s*\/?>/gi, "<br>")
    .trim();
}

function parseHtmlTable(html: string): { header: string[]; rows: string[][] } | null {
  const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  const thRegex = /<th[^>]*>([\s\S]*?)<\/th>/gi;
  const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
  const header: string[] = [];
  const rows: string[][] = [];
  let trMatch: RegExpExecArray | null;

  while ((trMatch = trRegex.exec(html)) !== null) {
    const rowHtml = trMatch[1];
    const ths = [...rowHtml.matchAll(thRegex)];
    if (ths.length > 0 && header.length === 0) {
      for (const m of ths) header.push(cleanHtmlCell(m[1]));
    } else {
      const tds = [...rowHtml.matchAll(tdRegex)];
      if (tds.length > 0) rows.push(tds.map((m) => cleanHtmlCell(m[1])));
    }
  }
  return { header, rows };
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

function isTableDivider(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && /^\|[\s\-:|]+\|$/.test(trimmed);
}

function renderTableFromData(
  header: string[],
  body: string[][],
  key: string | number
) {
  if (header.length === 0 && body.length === 0) return null;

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

function renderTable(tableLines: string[], key: string | number) {
  if (tableLines.length < 2) return null;
  const rows = tableLines.map((line) =>
    line.trim().split("|").slice(1, -1).map((cell) => cell.trim())
  );
  const header = rows[0];
  const hasDivider = isTableDivider(tableLines[1]);
  const body = rows.slice(hasDivider ? 2 : 1);
  return renderTableFromData(header, body, key);
}

const ALERT_CONFIGS: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; container: string; iconClass: string; defaultTitle: string }
> = {
  WARNING: { icon: AlertTriangle, container: "border-amber-500/40 bg-amber-500/10 text-foreground dark:border-amber-500/50 dark:bg-amber-500/15", iconClass: "text-amber-600 dark:text-amber-400", defaultTitle: "বিশেষ সতর্কতা (Warning)" },
  CAUTION: { icon: ShieldAlert, container: "border-destructive/40 bg-destructive/10 text-foreground dark:border-destructive/50 dark:bg-destructive/15", iconClass: "text-destructive", defaultTitle: "ঝুঁকি সতর্কতা (Caution)" },
  IMPORTANT: { icon: AlertCircle, container: "border-primary/40 bg-primary/10 text-foreground dark:border-primary/50 dark:bg-primary/15", iconClass: "text-primary", defaultTitle: "জরুরি তথ্য (Important Note)" },
  NOTE: { icon: Info, container: "border-blue-500/40 bg-blue-500/10 text-foreground dark:border-blue-500/50 dark:bg-blue-500/15", iconClass: "text-blue-600 dark:text-blue-400", defaultTitle: "জ্ঞাতব্য (Note)" },
  TIP: { icon: Info, container: "border-blue-500/40 bg-blue-500/10 text-foreground dark:border-blue-500/50 dark:bg-blue-500/15", iconClass: "text-blue-600 dark:text-blue-400", defaultTitle: "টিপস (Health Tip)" },
};

function renderBlockquote(lines: string[], key: string | number) {
  if (lines.length === 0) return null;

  let fullText = lines.join("\n").trim();
  fullText = fullText.replace(
    /^\*\*\[!(WARNING|CAUTION|IMPORTANT|NOTE|TIP)\]\s*(.*?)\*\*/i,
    "[!$1] **$2**"
  );

  const alertMatch = fullText.match(
    /^\[!(WARNING|CAUTION|IMPORTANT|NOTE|TIP)\]:?\s*/i
  );

  if (alertMatch) {
    const alertType = alertMatch[1].toUpperCase();
    const remainingText = fullText.slice(alertMatch[0].length).trim();
    const config = ALERT_CONFIGS[alertType] || ALERT_CONFIGS.IMPORTANT;
    const Icon = config.icon;

    const contentParagraphs = remainingText
      ? remainingText
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [];

    return (
      <div
        key={key}
        className={`my-4 flex items-start gap-3 rounded-xl border p-4 sm:p-4.5 leading-relaxed shadow-2xs ${config.container}`}
        role="alert"
      >
        <Icon className={`size-5 shrink-0 mt-0.5 ${config.iconClass}`} />
        <div className="flex-1 space-y-1.5 text-sm sm:text-base">
          {contentParagraphs.length > 0 ? (
            contentParagraphs.map((para, pIdx) => (
              <p key={pIdx} className="leading-relaxed">
                {renderFormattedText(para)}
              </p>
            ))
          ) : (
            <p className="leading-relaxed font-semibold">{config.defaultTitle}</p>
          )}
        </div>
      </div>
    );
  }

  // Standard blockquote
  const quoteParagraphs = fullText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <blockquote
      key={key}
      className="my-4 border-l-4 border-primary/50 bg-muted/30 px-4 py-3 rounded-r-xl italic text-foreground/90 text-sm sm:text-base leading-relaxed space-y-1"
    >
      {quoteParagraphs.map((para, pIdx) => (
        <p key={pIdx}>{renderFormattedText(para)}</p>
      ))}
    </blockquote>
  );
}

function renderContentBlock(rawContent: string, blockKey: string | number): React.ReactNode {
  const normalized = (rawContent || "").replace(/\\n/g, "\n");
  const rawLines = normalized.split("\n");
  const nodes: React.ReactNode[] = [];
  let lineIdx = 0;

  while (lineIdx < rawLines.length) {
    const line = rawLines[lineIdx].trim();

    if (!line) {
      lineIdx++;
      continue;
    }

    // 1. Table Detection (lines starting and ending with | OR HTML <table>)
    if (/^<table\b/i.test(line) || isTableRow(line)) {
      if (/^<table\b/i.test(line)) {
        const tableHtmlLines: string[] = [];
        while (lineIdx < rawLines.length) {
          tableHtmlLines.push(rawLines[lineIdx]);
          if (/<\/table>/i.test(rawLines[lineIdx])) {
            lineIdx++;
            break;
          }
          lineIdx++;
        }
        const parsed = parseHtmlTable(tableHtmlLines.join("\n"));
        if (parsed && (parsed.header.length > 0 || parsed.rows.length > 0)) {
          nodes.push(
            renderTableFromData(
              parsed.header,
              parsed.rows,
              `${blockKey}-html-tbl-${lineIdx}`
            )
          );
        }
        continue;
      }

      const tableLines: string[] = [];
      while (lineIdx < rawLines.length && isTableRow(rawLines[lineIdx])) {
        tableLines.push(rawLines[lineIdx]);
        lineIdx++;
      }
      nodes.push(renderTable(tableLines, `${blockKey}-tbl-${lineIdx}`));
      continue;
    }

    // 2. Headings (##, ###, and ####)
    if (/^##\s+/.test(line)) {
      nodes.push(
        <h3 key={`${blockKey}-h3-${lineIdx}`} className="font-heading text-lg sm:text-xl font-bold text-foreground mt-6 mb-2">
          {renderFormattedText(line.replace(/^##\s+/, ""))}
        </h3>
      );
      lineIdx++;
      continue;
    }
    if (/^###\s+/.test(line)) {
      nodes.push(
        <h4 key={`${blockKey}-h4-${lineIdx}`} className="font-heading text-base sm:text-lg font-semibold text-foreground mt-4 mb-1.5">
          {renderFormattedText(line.replace(/^###\s+/, ""))}
        </h4>
      );
      lineIdx++;
      continue;
    }
    if (/^####\s+/.test(line)) {
      nodes.push(
        <h5 key={`${blockKey}-h5-${lineIdx}`} className="font-heading text-sm sm:text-base font-semibold text-foreground mt-3 mb-1">
          {renderFormattedText(line.replace(/^####\s+/, ""))}
        </h5>
      );
      lineIdx++;
      continue;
    }
    if (/^#{5,6}\s+/.test(line)) {
      nodes.push(
        <h6 key={`${blockKey}-h6-${lineIdx}`} className="font-heading text-xs sm:text-sm font-semibold text-foreground mt-2 mb-1">
          {renderFormattedText(line.replace(/^#{5,6}\s+/, ""))}
        </h6>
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

    // 6. Blockquote & Alert Callouts (> [!WARNING], > [!NOTE], etc.)
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (lineIdx < rawLines.length && rawLines[lineIdx].trim().startsWith(">")) {
        quoteLines.push(rawLines[lineIdx].trim().replace(/^>\s?/, ""));
        lineIdx++;
      }
      nodes.push(renderBlockquote(quoteLines, `${blockKey}-quote-${lineIdx}`));
      continue;
    }

    // 7. Fenced Code Block (```)
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      lineIdx++;
      while (lineIdx < rawLines.length && !rawLines[lineIdx].trim().startsWith("```")) {
        codeLines.push(rawLines[lineIdx]);
        lineIdx++;
      }
      if (lineIdx < rawLines.length) lineIdx++;
      nodes.push(
        <pre
          key={`${blockKey}-pre-${lineIdx}`}
          className="my-3 overflow-x-auto rounded-xl border border-border/80 bg-muted/60 p-4 font-mono text-xs sm:text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed shadow-2xs"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // 8. Regular prose paragraph
    const paraLines: string[] = [];
    while (
      lineIdx < rawLines.length &&
      rawLines[lineIdx].trim() &&
      !isTableRow(rawLines[lineIdx]) &&
      !/^<table\b/i.test(rawLines[lineIdx].trim()) &&
      !rawLines[lineIdx].trim().startsWith(">") &&
      !rawLines[lineIdx].trim().startsWith("```") &&
      !/^#{2,6}\s+/.test(rawLines[lineIdx].trim()) &&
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
    } else if (lineIdx < rawLines.length) {
      nodes.push(
        <p key={`${blockKey}-fallback-${lineIdx}`} className="leading-relaxed">
          {renderFormattedText(rawLines[lineIdx].trim())}
        </p>
      );
      lineIdx++;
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
