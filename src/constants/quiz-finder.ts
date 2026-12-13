import { msg } from "@lingui/core/macro";
import { QUERY_PARAMS } from "@/constants/query-params";
import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_OPTION_COLORS,
  QUIZ_RESULT_KIND_OPTIONS,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizFinderAnswer, QuizFinderQuestion } from "@/types/quiz-finder";

// The address parameter that holds the answers of the quiz finder (on the
// home page and on /quizzes): the ids of the answers in the order of the questions, joined by
// dots (`?finder=history.ideology.short`), so a reload or a shared link keeps
// them. Like everything in an address it is English. It is one key of its
// own, apart from the filters of the quiz list on the same page
// (QUIZ_FILTER_PARAMS), so an answer never narrows that list and a filter
// never changes an answer.
export const QUIZ_FINDER_PARAM = QUERY_PARAMS.quizFinder;

// The separator of the answers in the address. No answer id holds it.
export const QUIZ_FINDER_SEPARATOR = ".";

// The answer every question ends with: it asks nothing of a quiz, so its
// mark is the equals sign - every answer is as good.
export const QUIZ_FINDER_ANY_ANSWER: QuizFinderAnswer = {
  id: "any",
  label: msg`Wszystko jedno`,
  icon: { kind: "set", id: "fa-equals", color: QUIZ_OPTION_COLORS.greyBlue },
};

// How many quizzes the finder lists: never fewer than `min`, however few
// match well, and at most `max` - two rows of the grid on a desktop.
export const QUIZ_FINDER_RESULT_LIMITS = { min: 3, max: 6 } as const;

// A quiz is listed when it scores at least this share of the best score.
export const QUIZ_FINDER_RELEVANCE_SHARE = 0.5;

// The questions of the finder, in the order they are asked. Their answers
// are the options of the quiz lists' filters, with their pictures, so a new
// topic (QUIZ_TAGS), a new kind of result or a new length is asked about,
// and drawn, without a change here;
// an answer no quiz of the catalogue has is not offered
// (getQuizFinderQuestions). The topic and the time weigh more than the kind
// of result, which most quizzes share.
export const QUIZ_FINDER_QUESTIONS: QuizFinderQuestion[] = [
  {
    id: "topic",
    name: msg`Temat`,
    text: msg`Co Cię interesuje?`,
    weight: 2,
    answers: QUIZ_TAG_OPTIONS.map(({ value, label, icon }) => ({
      id: value,
      label,
      icon,
      criterion: { kind: "tag", value },
    })),
  },
  {
    id: "result",
    name: msg`Wynik`,
    text: msg`Co ma pokazać wynik?`,
    weight: 1,
    answers: QUIZ_RESULT_KIND_OPTIONS.map(({ value, label, icon }) => ({
      id: value,
      label,
      icon,
      criterion: { kind: "result", value },
    })),
  },
  {
    id: "time",
    name: msg`Czas`,
    text: msg`Ile masz czasu?`,
    weight: 2,
    answers: QUIZ_LENGTH_OPTIONS.map(({ value, label, icon }) => ({
      id: value,
      label,
      icon,
      criterion: { kind: "length", value },
    })),
  },
];
