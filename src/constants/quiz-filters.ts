import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { QUERY_PARAMS } from "@/constants/query-params";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizCategoryTab,
  QuizFilters,
  QuizLength,
  QuizOptionIcon,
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
  icon?: QuizOptionIcon; // its picture, where the option has one
}

// An option that always has a picture: a new one of these lists is not
// complete without it.
export type QuizIconOption<Value extends string> = QuizFilterOption<Value> & {
  icon: QuizOptionIcon;
};

// The colours of the pictures of the options: the myPolitics hues of
// `src/index.css` (--color-mp-*) as values, under which a white glyph reads.
export const QUIZ_OPTION_COLORS = {
  blue: "#0092B8",
  darkBlue: "#00718F",
  red: "#E54C3C",
  green: "#4EB96F",
  orange: "#F89D37",
  purple: "#945BA4",
  turquoise: "#27B899",
  greyBlue: "#4E8EAC",
} as const;

// The options in the order they are drawn.
export const QUIZ_CATEGORY_TABS: QuizFilterOption<QuizCategoryTab>[] = [
  { value: "all", label: msg`Wszystkie` },
  { value: "electoral", label: msg`Wyborcze` },
  { value: "social", label: msg`Społecznościowe` },
];

// Each kind of result with the mark of what the result shows: the person
// (identity), the compass of views (ideologies), the building of a party,
// the person in a suit (candidates).
export const QUIZ_RESULT_KIND_OPTIONS: QuizIconOption<QuizResultKind>[] = [
  {
    value: "identity",
    label: msg`Tożsamość`,
    icon: { kind: "set", id: "fa-user", color: QUIZ_OPTION_COLORS.darkBlue },
  },
  {
    value: "ideology",
    label: msg`Ideologie`,
    icon: { kind: "set", id: "fa-compass", color: QUIZ_OPTION_COLORS.green },
  },
  {
    value: "party",
    label: msg`Partie`,
    icon: {
      kind: "set",
      id: "fa-landmark-flag",
      color: QUIZ_OPTION_COLORS.red,
    },
  },
  {
    value: "candidate",
    label: msg`Kandydaci`,
    icon: {
      kind: "set",
      id: "fa-user-tie",
      color: QUIZ_OPTION_COLORS.purple,
    },
  },
];

// Each length with a clock face filled for about as long as such a quiz
// takes: a sixth of an hour, a third and three quarters.
export const QUIZ_LENGTH_OPTIONS: QuizIconOption<QuizLength>[] = [
  {
    value: "short",
    label: msg`do 10 min`,
    icon: { kind: "clock", minutes: 10, color: QUIZ_OPTION_COLORS.blue },
  },
  {
    value: "medium",
    label: msg`11-20 min`,
    icon: { kind: "clock", minutes: 20, color: QUIZ_OPTION_COLORS.blue },
  },
  {
    value: "long",
    label: msg`20+ min`,
    icon: { kind: "clock", minutes: 45, color: QUIZ_OPTION_COLORS.blue },
  },
];

export const QUIZ_SORT_OPTIONS: QuizFilterOption<QuizSort>[] = [
  { value: "popular", label: msg`Najpopularniejsze` },
  { value: "newest", label: msg`Najnowsze` },
  { value: "shortest", label: msg`Najkrótsze` },
];
