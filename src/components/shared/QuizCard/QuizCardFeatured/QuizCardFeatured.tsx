import { useLingui } from "@lingui/react";
import { useId } from "react";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import type { QuizCardFeaturedProps } from "./QuizCardFeatured.types";
import { QuizCardFeaturedPicture } from "./QuizCardFeaturedPicture/QuizCardFeaturedPicture";
import { useFeaturedRowMotion } from "./utils/useFeaturedRowMotion";

// A quiz the home page puts forward, as one link to its page: a picture on
// the quiz's own background with its orientations big, centred and moving
// along, beside the text from the tablet up and above it on a phone; the
// name or the logo with the play mark, the description and the facts pinned
// to the bottom. It fills its grid cell, so two cards side by side are as
// tall as each other.
export const QuizCardFeatured = ({ quiz }: QuizCardFeaturedProps) => {
  const { i18n } = useLingui();
  const titleId = useId();
  const detailsId = useId();
  const factsId = useId();
  const facts = useQuizCatalogueFacts(quiz);
  const motion = useFeaturedRowMotion<HTMLAnchorElement>(
    quiz.orientations.length,
  );

  return (
    <Link
      ref={motion.ref}
      to={PATHS.quiz(quiz.slug)}
      aria-labelledby={titleId}
      aria-describedby={detailsId}
      className={`group flex size-full flex-col overflow-hidden rounded-3xl border border-gi-dark-ash bg-gi-ash transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_54_66/0.25)] md:flex-row ${FOCUS_CLASS_NAME}`}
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
            id={titleId}
            name={i18n._(quiz.name)}
            logoUrl={quiz.logoUrl}
            layout="featured"
          />
          <QuizCardPlay layout="featured" />
        </div>
        <div id={detailsId} className="flex flex-1 flex-col gap-4">
          {quiz.description && (
            <p className="text-base leading-5.5 text-gi-primary">
              {i18n._(quiz.description)}
            </p>
          )}
          <QuizCardFacts id={factsId} facts={facts} layout="featured" />
        </div>
      </div>
    </Link>
  );
};
