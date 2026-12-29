import type { I18n } from "@lingui/core";

import type { QuizText } from "@/types/quiz-catalogue";

// A text of a quiz as it is shown: one from the API as it is - it is in the
// language it was written in - and a message of the app translated.
export const readQuizText = (text: QuizText, i18n: I18n): string =>
  typeof text === "string" ? text : i18n._(text);
