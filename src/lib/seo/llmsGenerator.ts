import { collectLlmsKnowledgeData } from "./llmsDataCollector";
import {
  formatStrictLlmsTxt,
  formatHeaderSection,
  formatGeographicSection,
  formatCoreServicesSection,
  formatPartnersSection,
  formatEnglishHealthcareIndexSection,
  formatEmergencySection,
  formatDirectAnswersSection,
  formatCanonicalRoutesSection,
} from "./llmsFormatters";
import {
  formatDiagnosticTestsSection,
  formatDoctorsSection,
} from "./llmsMedicalFormatters";
import {
  formatSymptomsSection,
  formatFirstAidSection,
} from "./llmsClinicalFormatters";
import { LlmsKnowledgeData } from "./llmsTypes";

/**
 * Generates strictly specification-compliant curated index markdown for /llms.txt (per llmstxt.org).
 * Target: Clean machine-parsable Markdown for AI agents and zero audit issues on Semrush.
 */
export async function generateLlmsTxt(cachedData?: LlmsKnowledgeData): Promise<string> {
  const data = cachedData || (await collectLlmsKnowledgeData());
  return formatStrictLlmsTxt(data);
}

/**
 * Maximum byte size for /llms-full.txt (strictly under 500 KB budget).
 */
export const LLMS_FULL_MAX_BYTES = 500 * 1024;

function enforceByteBudget(content: string, maxBytes: number): string {
  const buf = Buffer.from(content, "utf-8");
  if (buf.length <= maxBytes) {
    return content;
  }

  const footer =
    "\n\n---\n*Truncated to stay within the 500 KB LLM context budget. See https://www.healthclubfeni.com/blog and https://www.healthclubfeni.com/en/blog for the complete archive.*\n";
  const footerBytes = Buffer.byteLength(footer, "utf-8");
  const targetBytes = Math.max(0, maxBytes - footerBytes);
  const sliced = buf.subarray(0, targetBytes).toString("utf-8");
  const lastNewline = sliced.lastIndexOf("\n");
  const cleanSlice = lastNewline > 0 ? sliced.slice(0, lastNewline) : sliced;
  return `${cleanSlice}${footer}`;
}

/**
 * Generates exhaustive, comprehensive knowledge base markdown for /llms-full.txt.
 * Target: Deep retrieval, large context models, RAG indexing, complete directories.
 */
export async function generateLlmsFullTxt(cachedData?: LlmsKnowledgeData): Promise<string> {
  const data = cachedData || (await collectLlmsKnowledgeData());

  let output = "";
  output += formatHeaderSection(true);
  output += formatGeographicSection();
  output += formatCoreServicesSection();
  output += formatPartnersSection(data.partners, true);
  output += formatEnglishHealthcareIndexSection();
  output += formatDiagnosticTestsSection(data.tests, true);
  output += formatDoctorsSection(data.doctors, true);
  output += formatSymptomsSection(data.symptoms, true);
  output += formatFirstAidSection(data.firstAidProtocols, true);
  output += formatEmergencySection(data.ambulances, data.bloodDonors, true);
  output += formatDirectAnswersSection();
  output += formatCanonicalRoutesSection(data.blogPosts, true);

  return enforceByteBudget(output, LLMS_FULL_MAX_BYTES);
}
