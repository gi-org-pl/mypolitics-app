import type { Survey } from "@/types/survey";

import type { QuizVoice } from "./quizVoiceContext";

// A quiz with one author speaks as that author; one with several, or none,
// speaks for itself, with its logo.
export const toQuizVoice = ({
  authors = [],
  logoUrl,
}: Pick<Survey, "authors" | "logoUrl">): QuizVoice =>
  authors.length === 1
    ? { name: authors[0].name, imageUrl: authors[0].imageUrl ?? logoUrl }
    : { imageUrl: logoUrl };
