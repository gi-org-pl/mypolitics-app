import { Link } from "react-router";

import { QUIZ_CARD_TITLE_CLASS_NAMES } from "@/constants/quiz-card";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

import { CARD_LINK_CLASS_NAME } from "../QuizCard.constants";
import { QuizCardName } from "./QuizCardName/QuizCardName";
import {
  LOGO_CLASS_NAMES,
  ROOM_CLASS_NAMES,
  TONE_CLASS_NAMES,
} from "./QuizCardTitle.constants";
import type { QuizCardTitleProps } from "./QuizCardTitle.types";

// The quiz's name as the card's heading, or its logo with the name as the
// logo's alternative text: white on the tile's picture, in the brand's
// colour on a phone row. A logo that fails to load gives way to the name.
// The heading holds the card's one link, stretched over the whole card; the
// landing page it opens comes with a view transition. A card with nowhere to
// lead (an example) has the heading alone.
export const QuizCardTitle = ({
  name,
  logoUrl,
  layout,
  to,
  describedBy,
  level = 3,
}: QuizCardTitleProps) => {
  const { hasFailed, markFailed } = useUrlFailure(logoUrl);
  const Heading = level === 2 ? "h2" : "h3";
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const title =
    logoUrl === undefined || hasFailed ? (
      <QuizCardName name={name} />
    ) : (
      <img
        src={logoUrl}
        alt={name}
        className={LOGO_CLASS_NAMES[layout]}
        onError={markFailed}
      />
    );

  return (
    <Heading
      className={`${QUIZ_CARD_TITLE_CLASS_NAMES[layout]} ${ROOM_CLASS_NAMES[layout]} ${TONE_CLASS_NAMES[layout]}`}
    >
      {to === undefined ? (
        title
      ) : (
        <Link
          to={to}
          data-quiz-card-link
          viewTransition={isTransitionAllowed}
          aria-describedby={describedBy}
          className={CARD_LINK_CLASS_NAME}
        >
          {title}
        </Link>
      )}
    </Heading>
  );
};
