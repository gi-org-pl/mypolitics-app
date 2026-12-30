import type { QuizFilters } from "@/types/quiz-filters";

// Whether the filters leave out any quiz: a search or a chosen option. The
// order alone narrows nothing.
export const isQuizListNarrowed = ({
  query,
  resultKinds,
  tags,
  lengths,
}: QuizFilters): boolean =>
  query.trim() !== "" ||
  resultKinds.length > 0 ||
  tags.length > 0 ||
  lengths.length > 0;
