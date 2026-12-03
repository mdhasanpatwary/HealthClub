export const BILINGUAL_IN_LANGUAGE = ["bn-BD", "en-US"] as const;

export interface BilingualToolFaq {
  qBn: string;
  aBn: string;
  qEn?: string;
  aEn?: string;
}

/**
 * Emit bilingual FAQPage JSON-LD containing both Bengali and English Q&A pairs
 * so Google, Voice Assistants, and LLM search engines index both languages cleanly.
 */
export function buildBilingualToolFaqsJsonLd(
  faqs: readonly BilingualToolFaq[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: [...BILINGUAL_IN_LANGUAGE],
    mainEntity: faqs.flatMap((faq) => {
      const entries = [
        {
          "@type": "Question",
          name: faq.qBn,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.aBn,
          },
        },
      ];
      if (faq.qEn && faq.aEn) {
        entries.push({
          "@type": "Question",
          name: faq.qEn,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.aEn,
          },
        });
      }
      return entries;
    }),
  };
}

/**
 * Enrich a calculator WebApplication JSON-LD entity with bilingual language tags,
 * an English alternateName, and English clinical overview text.
 */
export function enrichBilingualWebApp<T extends Record<string, unknown>>(
  app: T,
  alternateName: string,
  descriptionEn: string
) {
  return {
    ...app,
    alternateName,
    inLanguage: [...BILINGUAL_IN_LANGUAGE],
    description: `${String(app.description || "")} ${descriptionEn}`.trim(),
  };
}
