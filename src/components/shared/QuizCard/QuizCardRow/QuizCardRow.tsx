import { useLingui } from "@lingui/react";
import { useId } from "react";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardThumbnail } from "../QuizCardThumbnail/QuizCardThumbnail";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import { toRowFacts } from "../utils/toRowFacts";
import type { QuizCardRowProps } from "./QuizCardRow.types";

// The row of a list on a phone: one link to the quiz's page with the
// thumbnail, the name (wrapping, never cut) or the logo, the questions and
// the time, and the play mark.
export const QuizCardRow = ({ quiz }: QuizCardRowProps) => {
  const { i18n } = useLingui();
  const titleId = useId();
  const factsId = useId();
  const facts = toRowFacts(useQuizCatalogueFacts(quiz));
  const name = i18n._(quiz.name);
  const motion = useOrientationRowMotion<HTMLAnchorElement>(
    quiz.orientations.length,
  );
  const shift = useOrientationShift(motion.step);

  return (
    <Link
      ref={motion.ref}
      to={PATHS.quiz(quiz.slug)}
      aria-labelledby={titleId}
      aria-describedby={facts.length > 0 ? factsId : undefined}
      className={`group flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-2 pr-3 pl-2 transition-colors duration-200 hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
      {...motion.handlers}
    >
      <QuizCardThumbnail
        slug={quiz.slug}
        name={name}
        colors={quiz.colors}
        orientations={quiz.orientations}
        shift={shift}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <QuizCardTitle
          id={titleId}
          name={name}
          logoUrl={quiz.logoUrl}
          layout="row"
        />
        <QuizCardFacts id={factsId} facts={facts} layout="row" />
      </div>
      <QuizCardPlay layout="row" />
    </Link>
  );
};
