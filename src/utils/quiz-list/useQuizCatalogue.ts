import { useLingui } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizCatalogueState, QuizListEntry } from "@/types/quiz-catalogue";
import { keepShownRankings } from "@/utils/quiz-score/keepShownRankings";

const NO_QUIZZES: QuizListEntry[] = [];

// The quizzes of the lists, always asked of the API, so that a quiz tagged
// after the site was built is shown. Until the API answers, and when it
// fails, the quizzes are those the page came with (`seed`), those another
// page of the visit read, or the ones the build had: only with none of them
// is the list loading, or failed. A page that came with an empty list knows
// nothing: quizzes may have been tagged since the build, so there are none
// only when the API says so. What the API answers does not move the quizzes
// already on the page (`keepShownRankings`).
export const useQuizCatalogue = (
  seed?: QuizListEntry[] | null,
): QuizCatalogueState => {
  const { i18n } = useLingui();
  const language = i18n.locale;
  const [quizzes, setQuizzes] = useState(() =>
    seed?.length ? seed : quizCatalogueStore.peek(language),
  );
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isLeft = false;

    if (seed) quizCatalogueStore.keep(language, seed);

    quizCatalogueStore.restore(language).then((restored) => {
      if (!isLeft) setQuizzes((current) => current ?? restored);
    });
    quizCatalogueStore.read(language).then(
      (read) => {
        if (!isLeft) {
          setQuizzes((current) => keepShownRankings(read, current));
        }
      },
      () => {
        if (!isLeft) setHasFailed(true);
      },
    );

    return () => {
      isLeft = true;
    };
  }, [language, attempt]);

  const retry = useCallback(() => {
    setHasFailed(false);
    setAttempt((current) => current + 1);
  }, []);

  if (quizzes) return { status: "ready", quizzes, retry };

  return {
    status: hasFailed ? "failed" : "loading",
    quizzes: NO_QUIZZES,
    retry,
  };
};
