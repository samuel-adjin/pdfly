import type { ToolPageText } from "../registry";

/**
 * Compact builder for translated tool pages, so each language file reads as
 * plain text for reviewers: [title, body] steps and [question, answer] pairs.
 */
export function page(
  title: string,
  description: string,
  heading: string,
  intro: string,
  howToTitle: string,
  steps: readonly (readonly [string, string])[],
  faq: readonly (readonly [string, string])[],
): ToolPageText {
  return {
    title,
    description,
    heading,
    intro,
    guide: {
      howToTitle,
      steps: steps.map(([stepTitle, body]) => ({ title: stepTitle, body })),
      faq: faq.map(([q, a]) => ({ q, a })),
    },
  };
}

export type TranslatedToolPages = Readonly<Record<string, ToolPageText>>;
