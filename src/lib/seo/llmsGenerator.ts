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

  return output;
}
