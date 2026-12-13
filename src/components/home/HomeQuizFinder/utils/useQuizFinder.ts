import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import {
  QUIZ_FINDER_PARAM,
  QUIZ_FINDER_SEPARATOR,
} from "@/constants/quiz-finder";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";
import { findQuizzes } from "@/utils/quiz-finder/findQuizzes";
import { getQuizFinderQuestions } from "@/utils/quiz-finder/getQuizFinderQuestions";
import { readQuizFinderAnswers } from "@/utils/quiz-finder/readQuizFinderAnswers";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

// The state of the finder: the questions the catalogue can answer, the
// answers given, the question on screen and, once every question is
// answered, the quizzes found. The answers are kept in the address in place
// of its current entry, without scrolling, so a reload or a link keeps them;
// other parameters stay as they are. The prerendered page has no answers, so
// those of the address follow once the page has hydrated. From the first
// answer on the answers of the person win over the address, which follows
// them a moment later.
//
// The question on screen is the first one not answered, unless the person
// went back or opened an answer of the summary again; answering it goes on
// to the first question not answered, or to the quizzes found.
export const useQuizFinder = (
  catalogue: readonly QuizCatalogueEntry[],
  asked: readonly QuizFinderQuestion[],
) => {
  const questions = useMemo(
    () => getQuizFinderQuestions(asked, catalogue),
    [asked, catalogue],
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const isHydrated = useIsHydrated();
  const [chosen, setChosen] = useState<string[]>();
  const [openIndex, setOpenIndex] = useState<number>();
  const answers =
    chosen ??
    (isHydrated
      ? readQuizFinderAnswers(searchParams.get(QUIZ_FINDER_PARAM), questions)
      : []);
  const index = Math.min(openIndex ?? answers.length, questions.length);
  const isDone = index === questions.length;

  const write = useCallback(
    (next: string[]) => {
      setChosen(next);
      setSearchParams(
        (params) => {
          if (next.length > 0)
            params.set(QUIZ_FINDER_PARAM, next.join(QUIZ_FINDER_SEPARATOR));
          else params.delete(QUIZ_FINDER_PARAM);

          return params;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  return {
    questions,
    answers,
    index,
    question: isDone ? undefined : questions[index],
    found: isDone ? findQuizzes(catalogue, questions, answers) : undefined,
    // Whether the person has done anything yet: what appears after that takes
    // the focus, what the page opens with does not.
    hasActed: chosen !== undefined || openIndex !== undefined,
    answer: (answerId: string) => {
      const next = [...answers];

      next[index] = answerId;
      write(next);
      setOpenIndex(undefined);
    },
    back: () => setOpenIndex(Math.max(0, index - 1)),
    edit: (questionIndex: number) => setOpenIndex(questionIndex),
    restart: () => {
      write([]);
      setOpenIndex(undefined);
    },
  };
};
