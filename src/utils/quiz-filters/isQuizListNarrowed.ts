import type { QuizFilters } from "@/types/quiz-filters";

// Whether the filters leave out any quiz: a search, a category other than
// all of them, or a chosen option. The order alone narrows nothing.
export const isQuizListNarrowed = ({
  query,
  category,
  resultKinds,
  tags,
  lengths,
}: QuizFilters): boolean =>
  query.trim() !== "" ||
  category !== "all" ||
  resultKinds.length > 0 ||
  tags.length > 0 ||
  lengths.length > 0;
