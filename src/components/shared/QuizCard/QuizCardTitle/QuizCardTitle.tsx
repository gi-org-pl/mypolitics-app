import { Link } from "react-router";

import { useUrlFailure } from "@/utils/url/useUrlFailure";

import { CARD_LINK_CLASS_NAME } from "../QuizCard.constants";
import { LOGO_CLASS_NAMES, TITLE_CLASS_NAMES } from "./QuizCardTitle.constants";
import type { QuizCardTitleProps } from "./QuizCardTitle.types";

// The quiz's name as the card's heading, or its logo with the name as the
// logo's alternative text: white on the tile's picture, in the brand's
// colour on a phone row. A logo that fails to load gives way to the name.
// The heading holds the card's one link, stretched over the whole card.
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

  return (
    <Heading className={TITLE_CLASS_NAMES[layout]}>
      <Link
        to={to}
        data-quiz-card-link
        aria-describedby={describedBy}
        className={CARD_LINK_CLASS_NAME}
      >
        {logoUrl === undefined || hasFailed ? (
          name
        ) : (
          <img
            src={logoUrl}
            alt={name}
            className={LOGO_CLASS_NAMES[layout]}
            onError={markFailed}
          />
        )}
      </Link>
    </Heading>
  );
};
