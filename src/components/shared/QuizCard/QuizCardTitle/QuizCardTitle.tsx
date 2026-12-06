import { useUrlFailure } from "@/utils/url/useUrlFailure";

import { LOGO_CLASS_NAMES, TITLE_CLASS_NAMES } from "./QuizCardTitle.constants";
import type { QuizCardTitleProps } from "./QuizCardTitle.types";

// The quiz's name as the card's heading, or its logo with the name as the
// logo's alternative text: white on the tile's picture, in the brand's
// colour on a phone row. A logo that fails to load gives way to the name.
export const QuizCardTitle = ({
  id,
  name,
  logoUrl,
  layout,
}: QuizCardTitleProps) => {
  const { hasFailed, markFailed } = useUrlFailure(logoUrl);

  return (
    <h3 id={id} className={TITLE_CLASS_NAMES[layout]}>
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
    </h3>
  );
};
