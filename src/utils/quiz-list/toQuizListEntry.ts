import { QUIZ_CARD_FACTS } from "@/constants/quiz-card-facts";
import type { QuizListItem } from "@/services/api/schemas/quizListItem";
import { readQuizOrientations } from "@/services/api/utils/orientation/readQuizOrientations";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";
import { getCatalogueOrientations } from "@/utils/quiz-catalogue/getCatalogueOrientations";
import { getQuizResultKinds } from "@/utils/quiz-catalogue/getQuizResultKinds";
import { readQuizLogoUrl } from "@/utils/quiz-logo/readQuizLogoUrl";
import { isFundingTag } from "@/utils/quiz-tags/isFundingTag";
import { isQuizSpecialTag } from "@/utils/quiz-tags/isQuizSpecialTag";
import { toQuizTag } from "@/utils/quiz-tags/toQuizTag";

import { getListedSlug } from "./getListedSlug";
import { getTotalTakers } from "./getTotalTakers";

// A quiz of the API's list as the lists of the app draw it. Its address is
// its slug; a quiz without one is addressed by its identifier. The API has no
// category: a quiz with the topic of elections is an electoral one, any
// other a social one. What the API cannot say comes from `QUIZ_CARD_FACTS`.
// A fact that is not known is left out.
export const toQuizListEntry = (item: QuizListItem): QuizListEntry => {
  const slug = getListedSlug(item) ?? item.id;
  const facts = Object.hasOwn(QUIZ_CARD_FACTS, slug)
    ? QUIZ_CARD_FACTS[slug]
    : {};
  const orientations = readQuizOrientations(item.orientations, {
    isOfficialQuiz: false,
  });
  const tags = (item.tags ?? [])
    .filter((tag) => typeof tag === "string")
    .flatMap((tag) => toQuizTag(tag) ?? []);
  const fundingTags = (item.tags ?? []).filter(isFundingTag);
  const takers = getTotalTakers(slug, item.project?.totalSolvedSurveys);
  const { completionRate, averageRating: rating } = item.project ?? {};
  const logoUrl = readQuizLogoUrl(item.logoUrl) ?? facts.logoUrl;

  return {
    surveyId: item.id,
    hasDetails: item.createdAt !== undefined,
    slug,
    ...(item.project === undefined ? {} : { projectId: item.project.id }),
    name: item.title,
    ...(item.description === undefined
      ? {}
      : { description: item.description }),
    ...(logoUrl === undefined ? {} : { logoUrl }),
    category: tags.includes("elections") ? "electoral" : "social",
    tags,
    specialTags: (item.tags ?? []).filter(isQuizSpecialTag),
    ...(fundingTags.length === 0 ? {} : { fundingTags }),
    questionCount: item.questionCount ?? 0,
    ...(item.averageFinishTime ? { minutes: item.averageFinishTime } : {}),
    ...(takers === undefined ? {} : { takers }),
    ...(completionRate === undefined ? {} : { completionRate }),
    ...(rating === undefined ? {} : { rating }),
    ...(item.createdAt ? { publishedAt: item.createdAt } : {}),
    colors: getQuizColors(orientations.map(({ color }) => color)),
    resultKinds: item.resultKinds ?? getQuizResultKinds(orientations),
    orientations: getCatalogueOrientations(orientations, facts.orientationType),
  };
};
