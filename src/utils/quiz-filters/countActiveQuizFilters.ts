import type { QuizFilters } from "@/types/quiz-filters";

// How many options of the filters of a phone are chosen - the number their
// button shows. The search and the topics are in view beside the button, and
// the order narrows nothing, so they do not count.
export const countActiveQuizFilters = ({
  resultKinds,
  lengths,
}: QuizFilters): number => resultKinds.length + lengths.length;
