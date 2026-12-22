import { QUIZ_CARD_FACTS } from "@/constants/quiz-card-facts";
import type { QuizListItem } from "@/services/api/schemas/quizListItem";
import { readQuizOrientations } from "@/services/api/utils/orientation/readQuizOrientations";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";
import { getCatalogueOrientations } from "@/utils/quiz-catalogue/getCatalogueOrientations";
import { getQuizResultKinds } from "@/utils/quiz-catalogue/getQuizResultKinds";
import { isQuizSpecialTag } from "@/utils/quiz-tags/isQuizSpecialTag";
import { toQuizTag } from "@/utils/quiz-tags/toQuizTag";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";

import { getListedSlug } from "./getListedSlug";

// A quiz of the API's list as the lists of the app draw it. Its address is
// its slug: the API's, or the app's own for a quiz whose project it knows;
// a quiz with neither is addressed by its identifier. The API has no
// category: a quiz with the topic of elections is an electoral one, any
// other a social one. What the API cannot say comes from `QUIZ_CARD_FACTS`,
// among it how many times a quiz was solved on the old site, added to what
// the API counts. A fact that is not known is left out.
export const toQuizListEntry = (item: QuizListItem): QuizListEntry => {
  const slug = getListedSlug(item) ?? getQuizSlug(item.project?.id) ?? item.id;
  const facts = Object.hasOwn(QUIZ_CARD_FACTS, slug)
    ? QUIZ_CARD_FACTS[slug]
    : {};
  const orientations = readQuizOrientations(item.orientations, {
    isOfficialQuiz: false,
  });
  const tags = (item.tags ?? [])
    .filter((tag) => typeof tag === "string")
    .flatMap((tag) => toQuizTag(tag) ?? []);
  const takers = [item.project?.totalSolvedSurveys, facts.earlierTakers].filter(
    (count) => count !== undefined,
  );

  return {
    surveyId: item.id,
    hasDetails: item.createdAt !== undefined,
    slug,
    name: item.title,
    ...(item.description === undefined
      ? {}
      : { description: item.description }),
    ...(facts.logoUrl === undefined ? {} : { logoUrl: facts.logoUrl }),
    category: tags.includes("elections") ? "electoral" : "social",
    tags,
    specialTags: (item.tags ?? []).filter(isQuizSpecialTag),
    questionCount: item.questionCount ?? 0,
    ...(item.averageFinishTime ? { minutes: item.averageFinishTime } : {}),
    ...(takers.length === 0
      ? {}
      : { takers: takers.reduce((sum, count) => sum + count, 0) }),
    ...(item.createdAt ? { publishedAt: item.createdAt } : {}),
    colors: getQuizColors(orientations.map(({ color }) => color)),
    resultKinds: facts.resultKinds ?? getQuizResultKinds(orientations),
    orientations: getCatalogueOrientations(orientations, facts.orientationType),
  };
};
