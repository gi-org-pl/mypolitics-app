import type { QuizDraft } from "@/types/quiz-draft";

// Adds a language to the quiz. Its texts start empty and fall back to the
// default language; a language the quiz has already changes nothing.
export const addLanguage = (draft: QuizDraft, code: string): QuizDraft =>
  draft.languages.supported.includes(code)
    ? draft
    : {
        ...draft,
        languages: {
          ...draft.languages,
          supported: [...draft.languages.supported, code],
        },
      };
