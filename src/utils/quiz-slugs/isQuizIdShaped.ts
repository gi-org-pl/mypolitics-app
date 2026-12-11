import { QUIZ_ID_SHAPE } from "@/constants/quiz-slugs";

// Whether an address segment is shaped like an identifier of the API, which
// the API reads as the identifier of a quiz and never as a slug.
export const isQuizIdShaped = (text: string): boolean =>
  QUIZ_ID_SHAPE.test(text);
