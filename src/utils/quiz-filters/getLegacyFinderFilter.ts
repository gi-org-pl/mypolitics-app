import {
  QUIZ_FILTER_PARAMS,
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";

// What the answers of the quiz finder stood for, in the order of its
// questions.
const ANSWERED_FILTERS = [
  { name: QUIZ_FILTER_PARAMS.tags, options: QUIZ_TAG_OPTIONS },
  { name: QUIZ_FILTER_PARAMS.resultKinds, options: QUIZ_RESULT_KIND_OPTIONS },
  { name: QUIZ_FILTER_PARAMS.lengths, options: QUIZ_LENGTH_OPTIONS },
];

// The filter that stands for the answers of the quiz finder, which earlier
// versions kept in the address as `history.ideology.short` (the topic, the
// kind of result, the time; `any` for no preference). The finder ranked the
// quizzes and always listed some, while the filters leave out what does not
// match, and most of the combinations match nothing. So only the first
// answer that asks for something is kept.
export const getLegacyFinderFilter = (
  finder: string,
): { name: string; value: string } | undefined => {
  const answers = finder.split(".");
  const index = ANSWERED_FILTERS.findIndex(({ options }, position) =>
    options.some(({ value }) => value === answers[position]),
  );
  const filter = ANSWERED_FILTERS[index];
  const value = answers[index];

  return filter && value ? { name: filter.name, value } : undefined;
};
