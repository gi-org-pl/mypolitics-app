import { useLingui } from "@lingui/react";
import { useId } from "react";

import { PATHS } from "@/constants/paths";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { CARD_FOCUS_CLASS_NAME } from "../QuizCard.constants";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import type { QuizCardFeaturedProps } from "./QuizCardFeatured.types";
import { QuizCardFeaturedPicture } from "./QuizCardFeaturedPicture/QuizCardFeaturedPicture";
import { useFeaturedRowMotion } from "./utils/useFeaturedRowMotion";

// A quiz the home page puts forward, its title the one link to its page: a picture on
// the quiz's own background with its orientations big, centred and moving
// along, beside the text from the tablet up and above it on a phone; the
// name or the logo with the play mark, the description and the facts pinned
// to the bottom. It fills its grid cell, so two cards side by side are as
// tall as each other.
export const QuizCardFeatured = ({
  quiz,
  headingLevel,
}: QuizCardFeaturedProps) => {
  const { i18n } = useLingui();
  const detailsId = useId();
  const factsId = useId();
  const facts = useQuizCatalogueFacts(quiz);
  const motion = useFeaturedRowMotion<HTMLDivElement>(quiz.orientations.length);

  return (
    <div
      ref={motion.ref}
      className={`group ${START_BUTTON_GROUP_CLASS_NAME} relative isolate flex size-full flex-col overflow-hidden rounded-3xl border border-gi-dark-ash bg-gi-ash transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_54_66/0.25)] md:flex-row ${CARD_FOCUS_CLASS_NAME}`}
      {...motion.handlers}
    >
      <QuizCardFeaturedPicture
        slug={quiz.slug}
        colors={quiz.colors}
        orientations={quiz.orientations}
        shift={motion.shift}
        lead={motion.lead}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-5">
        <div className="flex min-h-12 items-center justify-between gap-3">
          <QuizCardTitle
            name={readQuizText(quiz.name, i18n)}
            logoUrl={quiz.logoUrl}
            layout="featured"
            to={quiz.isExample ? undefined : PATHS.quiz(quiz.slug)}
            describedBy={detailsId}
            level={headingLevel}
          />
          {!quiz.isExample && (
            <QuizCardPlay
              layout="featured"
              slug={quiz.slug}
              projectId={quiz.projectId}
            />
          )}
        </div>
        <div id={detailsId} className="flex flex-1 flex-col gap-4">
          {quiz.description && (
            <p className="text-base leading-5.5 text-gi-primary">
              {readQuizText(quiz.description, i18n)}
            </p>
          )}
          <QuizCardFacts id={factsId} facts={facts} layout="featured" />
        </div>
      </div>
    </div>
  );
};
