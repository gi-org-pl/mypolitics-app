import { useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { AdminSurvey } from "@/types/admin";
import type { QuizSpecialTag } from "@/types/quiz-tags";

const HERO_TAG: QuizSpecialTag = "hero";

// The page size of the reading: the home page shows one hero, so more than a
// few quizzes tagged hero at once is already a mistake to fix by hand.
const HERO_PAGE_SIZE = 10;

const readHeroQuizzes = async (
  language: string,
  signal: AbortSignal,
): Promise<AdminSurvey[]> => {
  const outcome = await listReviewQueue(
    getAdminHttpClient(),
    {
      statuses: ["PUBLISHED"],
      tags: [HERO_TAG],
      language,
      pageSize: HERO_PAGE_SIZE,
    },
    signal,
  );

  return outcome.kind === "listed"
    ? outcome.page.items.map(({ id, title, status }) => ({ id, title, status }))
    : [];
};

// The published quizzes other than this one that are tagged hero, with
// titles in the language of the page, for the review to say which quiz the
// home page shows in its hero. Read again for every quiz opened and every
// language, so that a hero changed on another quiz shows on coming back;
// none while it is read or when the reading fails - the note is then left
// out and the tag can still be set, as the hero row is only a warning.
export const useHeroElsewhere = (
  surveyId: string,
  language: string,
  load: (
    language: string,
    signal: AbortSignal,
  ) => Promise<AdminSurvey[]> = readHeroQuizzes,
): AdminSurvey[] => {
  const [read, setRead] = useState<{ key: string; quizzes: AdminSurvey[] }>();
  const key = JSON.stringify([surveyId, language]);

  useEffect(() => {
    const controller = new AbortController();

    load(language, controller.signal)
      .catch((): AdminSurvey[] => [])
      .then((quizzes) => {
        if (!controller.signal.aborted) setRead({ key, quizzes });
      });

    return () => controller.abort();
  }, [load, key, language]);

  return read?.key === key
    ? read.quizzes.filter(({ id }) => id !== surveyId)
    : [];
};
