import type { LegacyText } from "@/services/api/schemas/legacyQuiz";

// The Polish of a text of the old site, trimmed, or null when it has none.
export const toPolishText = (text: LegacyText): string | null => {
  const polish = typeof text === "string" ? text : text?.pl;

  return polish?.trim() || null;
};
