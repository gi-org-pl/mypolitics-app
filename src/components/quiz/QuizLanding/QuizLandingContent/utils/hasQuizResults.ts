import type { Survey } from "@/types/survey";

// Whether the app holds enough of a quiz to compute a result of it: its
// questions and its result modules.
export const hasQuizResults = (
  survey: Pick<Survey, "questions" | "resultModules">,
): boolean => survey.questions.length > 0 && survey.resultModules.length > 0;
