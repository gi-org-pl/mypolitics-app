import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { QUERY_PARAMS } from "@/constants/query-params";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizCategoryTab,
  QuizFilters,
  QuizLength,
} from "@/types/quiz-filters";

// The names of the address parameters that hold the filters of a quiz list,
// so that a link carries them from the home page to /quizzes and a reload
// keeps them. A list holds several values separated by commas.
export const QUIZ_FILTER_PARAMS = {
  query: QUERY_PARAMS.quizSearch,
  category: QUERY_PARAMS.quizCategory,
  resultKinds: QUERY_PARAMS.quizResultKinds,
  tags: QUERY_PARAMS.quizTopics,
  lengths: QUERY_PARAMS.quizLengths,
  sort: QUERY_PARAMS.quizSort,
} as const satisfies Record<keyof QuizFilters, string>;

// A list with nothing narrowed: every quiz, the most popular first.
export const DEFAULT_QUIZ_FILTERS: QuizFilters = {
  query: "",
  category: "all",
  resultKinds: [],
  tags: [],
  lengths: [],
  sort: "popular",
};

// The longest quiz of each length but the last, in minutes.
export const QUIZ_LENGTH_LIMITS: Record<Exclude<QuizLength, "long">, number> = {
  short: 10,
  medium: 20,
};

export interface QuizFilterOption<Value extends string> {
  value: Value;
  label: MessageDescriptor;
}

// The options in the order they are drawn.
export const QUIZ_CATEGORY_TABS: QuizFilterOption<QuizCategoryTab>[] = [
  { value: "all", label: msg`Wszystkie` },
  { value: "electoral", label: msg`Wyborcze` },
  { value: "social", label: msg`Społecznościowe` },
];

export const QUIZ_RESULT_KIND_OPTIONS: QuizFilterOption<QuizResultKind>[] = [
  { value: "identity", label: msg`Tożsamość` },
  { value: "ideology", label: msg`Ideologie` },
  { value: "party", label: msg`Partie` },
  { value: "candidate", label: msg`Kandydaci` },
];

export const QUIZ_LENGTH_OPTIONS: QuizFilterOption<QuizLength>[] = [
  { value: "short", label: msg`do 10 min` },
  { value: "medium", label: msg`11-20 min` },
  { value: "long", label: msg`20+ min` },
];

export const QUIZ_SORT_OPTIONS: QuizFilterOption<QuizSort>[] = [
  { value: "popular", label: msg`Najpopularniejsze` },
  { value: "newest", label: msg`Najnowsze` },
  { value: "shortest", label: msg`Najkrótsze` },
];
