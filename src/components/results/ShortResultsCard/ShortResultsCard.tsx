import { useEffect } from "react";

import { RINGS_CLASS_NAME } from "@/constants/rings";
import { loadEmojiFont } from "@/utils/avatar/loadEmojiFont";

import { ShortResultsAxes } from "./ShortResultsAxes/ShortResultsAxes";
import { ShortResultsBranding } from "./ShortResultsBranding/ShortResultsBranding";
import {
  CARD_FONT_FAMILY,
  CARD_WIDTH_CLASS_NAME,
  TRAITS_BESIDE_BRANDING_MAX,
} from "./ShortResultsCard.constants";
import type { ShortResultsCardProps } from "./ShortResultsCard.types";
import { ShortResultsIdentity } from "./ShortResultsIdentity/ShortResultsIdentity";
import { ShortResultsMatches } from "./ShortResultsMatches/ShortResultsMatches";
import { ShortResultsPosition } from "./ShortResultsPosition/ShortResultsPosition";
import { ShortResultsTraits } from "./ShortResultsTraits/ShortResultsTraits";
import { useCardDescription } from "./utils/useCardDescription";

// The result on one picture: who the taker is, where they stand, their axes,
// their closest matches and their traits, always in this order, and the name
// of the site and of the quiz at the end, which are always there. A part the
// quiz has nothing for is left out and the card is that much shorter, down to
// a height that is still a picture, where what there is stands in the middle.
//
// The very same element is shown on screen and saved as the image. Its width
// is fixed, and it is one image with one description.
export const ShortResultsCard = ({
  results,
  quizName,
  ref,
}: ShortResultsCardProps) => {
  const { identity, position, axes, matches, traits } = results;
  const description = useCardDescription(results, quizName);
  const isBrandingBeside =
    traits.length > 0 && traits.length <= TRAITS_BESIDE_BRANDING_MAX;

  useEffect(loadEmojiFont, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={description}
      data-testid="short-results-card"
      className={`relative isolate flex min-h-78.75 flex-col overflow-hidden bg-gi-dark-primary p-4 text-gi-primary ${CARD_WIDTH_CLASS_NAME}`}
      style={{ fontFamily: CARD_FONT_FAMILY }}
    >
      <span className={RINGS_CLASS_NAME} />
      <div className="flex flex-1 flex-col gap-3 rounded-3xl bg-linear-to-b from-white/15 to-white/75 p-3">
        {identity && <ShortResultsIdentity result={identity.result} />}
        <div className="my-auto flex flex-col gap-3">
          {position && <ShortResultsPosition module={position} />}
          {axes.length > 0 && <ShortResultsAxes axes={axes} />}
          {matches.length > 0 && <ShortResultsMatches matches={matches} />}
        </div>
        <div
          className={`flex ${isBrandingBeside ? "items-center gap-3" : "flex-col"}`}
        >
          {traits.length > 0 && <ShortResultsTraits traits={traits} />}
          <ShortResultsBranding
            quizName={quizName}
            isStacked={isBrandingBeside}
          />
        </div>
      </div>
    </div>
  );
};
