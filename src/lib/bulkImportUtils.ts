import { z } from "zod";
import {
  ImportEntityType,
  RawParsedData,
  ProcessedRow,
  ValidationIssue,
} from "@/types/bulkImport";
import { ENTITY_CONFIGS } from "./bulkImportConfigs";
import {
  doctorImportSchema,
  partnerImportSchema,
  bloodDonorImportSchema,
  ambulanceImportSchema,
  hotlineImportSchema,
} from "./bulkImportSchemas";

export { ENTITY_CONFIGS } from "./bulkImportConfigs";
export {
  doctorImportSchema,
  partnerImportSchema,
  bloodDonorImportSchema,
  ambulanceImportSchema,
  hotlineImportSchema,
} from "./bulkImportSchemas";

// --- Smart Auto-Mapping Helper ---

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Native RFC 4180 compliant CSV parser that supports quotes, commas, escaped quotes (""),
 * newlines inside quoted cells, and UTF-8 BOM.
 */
export function parseCsvText(text: string): { headers: string[]; rows: Record<string, string>[] } {
  // Strip UTF-8 BOM if present
  const cleanText = text.replace(/^\uFEFF/, "");
  if (!cleanText.trim()) {
    return { headers: [], rows: [] };
  }

  const records: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = "";
  let inQuotes = false;
  let i = 0;

  while (i < cleanText.length) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          // Escaped quote: "" -> "
          currentCell += '"';
          i += 2;
          continue;
        } else {
          // End of quoted cell
          inQuotes = false;
          i++;
          continue;
        }
      } else {
        currentCell += char;
        i++;
        continue;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
        i++;
        continue;
      } else if (char === ",") {
        currentRow.push(currentCell.trim());
        currentCell = "";
        i++;
        continue;
      } else if (char === "\r" || char === "\n") {
        if (char === "\r" && nextChar === "\n") {
          i += 2;
        } else {
          i++;
        }
        currentRow.push(currentCell.trim());
        currentCell = "";
        if (currentRow.some((c) => c.length > 0)) {
          records.push(currentRow);
        }
        currentRow = [];
        continue;
      } else {
        currentCell += char;
        i++;
        continue;
      }
    }
  }

  // Push final cell and row
  currentRow.push(currentCell.trim());
  if (currentRow.some((c) => c.length > 0)) {
    records.push(currentRow);
  }

  if (records.length === 0) {
    return { headers: [], rows: [] };
  }

  const rawHeaders = records[0];
  const headers = rawHeaders.filter((h) => h.length > 0 && !FORBIDDEN_KEYS.has(h.toLowerCase()));

  const rows: Record<string, string>[] = [];
  for (let r = 1; r < records.length; r++) {
    const rowRecord = records[r];
    const rowObj: Record<string, string> = Object.create(null);
    for (let c = 0; c < headers.length; c++) {
      const header = headers[c];
      const val = rowRecord[c] !== undefined ? rowRecord[c].trim() : "";
      rowObj[header] = val;
    }
    rows.push(rowObj);
  }

  return { headers, rows };
}

export function normalizeHeader(str: string): string {
  return str.toLowerCase().replace(/[\s_\-–—()[\]{}./\\]/g, "").trim();
}

export function autoMapColumns(
  rawHeaders: string[],
  entityType: ImportEntityType
): Record<string, string | null> {
  const config = ENTITY_CONFIGS[entityType];
  const mapping: Record<string, string | null> = {};

  for (const col of config.columns) {
    let matchedHeader: string | null = null;

    // 1. Direct match with key or label
    for (const raw of rawHeaders) {
      const normRaw = normalizeHeader(raw);
      if (normRaw === normalizeHeader(col.key) || normRaw === normalizeHeader(col.labelBn) || normRaw === normalizeHeader(col.labelEn)) {
        matchedHeader = raw;
        break;
      }
    }

    // 2. Match with aliases
    if (!matchedHeader) {
      for (const alias of col.aliases) {
        const normAlias = normalizeHeader(alias);
        for (const raw of rawHeaders) {
          const normRaw = normalizeHeader(raw);
          if (normRaw === normAlias || normRaw.includes(normAlias) || normAlias.includes(normRaw)) {
            matchedHeader = raw;
            break;
          }
        }
        if (matchedHeader) break;
      }
    }

    mapping[col.key] = matchedHeader;
  }

  return mapping;
}

// --- Parsing Functions ---

export async function parseFileToRawData(file: File): Promise<RawParsedData> {
  // If CSV, parse natively without loading SheetJS
  if (file.name.toLowerCase().endsWith(".csv") || file.type === "text/csv") {
    const text = await file.text();
    return parseCsvText(text);
  }

  // For .xlsx / .xls, dynamically load patched SheetJS (version >= 0.20.3)
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("File contains no sheets");
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, { defval: "" });

  if (json.length === 0) {
    return { headers: [], rows: [] };
  }

  // Extract all headers found across rows, filtering prototype pollution vectors
  const headersSet = new Set<string>();
  json.forEach((row) => {
    Object.keys(row).forEach((k) => {
      const cleanKey = k.trim();
      if (!FORBIDDEN_KEYS.has(cleanKey.toLowerCase())) {
        headersSet.add(cleanKey);
      }
    });
  });

  const headers = Array.from(headersSet);
  const rows: Record<string, string>[] = json.map((row) => {
    const stringRow: Record<string, string> = Object.create(null);
    for (const h of headers) {
      const val = row[h];
      stringRow[h] = val !== undefined && val !== null ? String(val).trim() : "";
    }
    return stringRow;
  });

  return { headers, rows };
}

// --- Row Processing & Validation Runner ---

export function processAndValidateRows(
  rawRows: Record<string, string>[],
  mapping: Record<string, string | null>,
  entityType: ImportEntityType
): ProcessedRow[] {
  return rawRows.map((rawRow, idx) => {
    const mappedObj: Record<string, unknown> = {};

    for (const [targetKey, sourceHeader] of Object.entries(mapping)) {
      if (sourceHeader && rawRow[sourceHeader] !== undefined) {
        mappedObj[targetKey] = rawRow[sourceHeader];
      } else {
        mappedObj[targetKey] = "";
      }
    }

    // Entity-specific normalizations
    if (entityType === "partners" && !mappedObj.logoText && mappedObj.name) {
      mappedObj.logoText = String(mappedObj.name).slice(0, 10);
    }
    if (entityType === "donors" && mappedObj.bloodGroup) {
      mappedObj.bloodGroup = String(mappedObj.bloodGroup).toUpperCase().replace(/\s/g, "");
    }
    if (entityType === "ambulances" && mappedObj.type) {
      const t = String(mappedObj.type).toUpperCase().trim();
      if (t.includes("NON")) mappedObj.type = "Non-AC";
      else if (t.includes("ICU")) mappedObj.type = "ICU";
      else if (t.includes("FREEZER")) mappedObj.type = "Freezer";
      else if (t.includes("AC")) mappedObj.type = "AC";
    }

    const errors: ValidationIssue[] = [];

    let schema: z.ZodTypeAny;
    switch (entityType) {
      case "doctors":
        schema = doctorImportSchema;
        break;
      case "partners":
        schema = partnerImportSchema;
        break;
      case "donors":
        schema = bloodDonorImportSchema;
        break;
      case "ambulances":
        schema = ambulanceImportSchema;
        break;
      case "hotlines":
        schema = hotlineImportSchema;
        break;
    }

    const parsed = schema.safeParse(mappedObj);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        errors.push({
          field: issue.path.join(".") || "general",
          message: issue.message,
        });
      });
    }

    return {
      id: `row-${idx + 1}-${Math.random().toString(36).slice(2, 7)}`,
      rowIndex: idx + 1,
      data: (parsed.success ? parsed.data : mappedObj) as Record<string, unknown>,
      raw: rawRow,
      isValid: parsed.success,
      errors,
    };
  });
}

// --- Sample Template Downloads ---

function downloadCsvBlob(headers: string[], rows: string[][], filename: string): void {
  const formatCell = (val: string) => {
    if (val.includes(",") || val.includes('"') || val.includes("\n") || val.includes("\r")) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };

  const lines = [
    headers.map(formatCell).join(","),
    ...rows.map((row) => row.map(formatCell).join(",")),
  ];

  // Include UTF-8 BOM (\uFEFF) so Excel on Windows opens Bengali characters correctly without garbling
  const csvContent = "\uFEFF" + lines.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadSampleTemplate(
  entityType: ImportEntityType,
  format: "xlsx" | "csv"
): Promise<void> {
  const config = ENTITY_CONFIGS[entityType];
  const headers = config.columns.map((c) => c.labelEn);
  const sampleRow1 = config.columns.map((c) => c.exampleValue || "");
  const filename = `healthclub_template_${entityType}.${format}`;

  // Native CSV export with zero external dependency and UTF-8 BOM
  if (format === "csv") {
    downloadCsvBlob(headers, [sampleRow1], filename);
    return;
  }

  // XLSX export via patched SheetJS (0.20.3)
  const XLSX = await import("xlsx");
  const data = [headers, sampleRow1];
  const ws = XLSX.utils.aoa_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, config.titleEn.slice(0, 30));
  XLSX.writeFile(wb, filename);
}
