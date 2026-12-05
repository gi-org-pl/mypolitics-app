import type { LegacyText } from "@/services/api/schemas/legacyQuiz";
import type { BundleText } from "@/services/api/schemas/quizBundle";

// A text of the old site as the API takes it: its Polish, trimmed - the only
// language the quizzes of the old site are mocked in - or null when it has
// none. A plain text is taken as Polish.
export const toBundleText = (text: LegacyText): BundleText | null => {
  const polish = (typeof text === "string" ? text : text?.pl)?.trim();

  return polish ? { pl: polish } : null;
};
