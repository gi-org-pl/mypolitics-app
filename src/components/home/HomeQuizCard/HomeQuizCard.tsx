import { Trans, useLingui } from "@lingui/react";

import { QuizCard } from "@/components/quiz/QuizCard/QuizCard";
import { getQuizPagePath } from "@/utils/survey/getQuizPagePath";

import { COMING_SOON_TAG } from "./HomeQuizCard.constants";
import type { HomeQuizCardProps } from "./HomeQuizCard.types";

// A quiz of the home page as a card: the texts of the quiz are translated
// here, and the lead of its description is set in bold. The featured card is
// the highlighted one with the start label; its picture belongs to the card
// on a narrow screen only, because a wide one shows it in the banner beside
// the card. A quiz the app has a page for starts with a link to that page; one
// it has none for yet has no start control, only the tag that says it comes
// soon, so the home page never links to a page that does not exist.
export const HomeQuizCard = ({
  quiz,
  isFeatured = false,
}: HomeQuizCardProps) => {
  const { i18n } = useLingui();
  const pagePath = getQuizPagePath(quiz.id);
  const tags =
    pagePath === undefined ? [COMING_SOON_TAG, ...quiz.tags] : quiz.tags;

  return (
    <QuizCard
      title={i18n._(quiz.name)}
      logoUrl={quiz.logoUrl}
      backgroundUrl={quiz.backgroundUrl}
      cta={quiz.badge && i18n._(quiz.badge)}
      description={
        quiz.description && (
          <Trans
            id={quiz.description.id}
            message={quiz.description.message}
            components={{ 0: <strong /> }}
          />
        )
      }
      tags={tags.map((tag) => i18n._(tag))}
      isHighlighted={isFeatured}
      isShowStartText={isFeatured}
      isImageHiddenOnWide={isFeatured}
      isButtonDisabled={pagePath === undefined}
      buttonHref={pagePath}
    />
  );
};
