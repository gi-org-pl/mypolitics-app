import type { Survey } from "@/types/survey";

import type { QuizVoice } from "./quizVoiceContext";

// A quiz with one author speaks as that author; one with several, or none,
// speaks for itself.
export const toQuizVoice = ({
  authors = [],
}: Pick<Survey, "authors">): QuizVoice =>
  authors.length === 1 ? { name: authors[0].name } : {};
