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
// home page shows in its hero. Read once per language; none while it is
// read or when the reading fails - the note is then left out, the tag can
// still be set.
export const useHeroElsewhere = (
  surveyId: string,
  language: string,
  load: (
    language: string,
    signal: AbortSignal,
  ) => Promise<AdminSurvey[]> = readHeroQuizzes,
): AdminSurvey[] => {
  const [read, setRead] = useState<AdminSurvey[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    load(language, controller.signal).then((quizzes) => {
      if (!controller.signal.aborted) setRead(quizzes);
    });

    return () => controller.abort();
  }, [load, language]);

  return read.filter(({ id }) => id !== surveyId);
};
