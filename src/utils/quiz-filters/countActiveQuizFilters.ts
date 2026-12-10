import type { QuizFilters } from "@/types/quiz-filters";

// How many options of the "Filtry" set are chosen - the number the button
// shows. The search, the category tab and the order have controls of their
// own and do not count.
export const countActiveQuizFilters = ({
  resultKinds,
  tags,
  lengths,
}: QuizFilters): number => resultKinds.length + tags.length + lengths.length;
