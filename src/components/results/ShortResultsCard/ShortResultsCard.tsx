import { useEffect } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { loadEmojiFont } from "@/utils/avatar/loadEmojiFont";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";

import { ShortResultsAxes } from "./ShortResultsAxes/ShortResultsAxes";
import { ShortResultsBranding } from "./ShortResultsBranding/ShortResultsBranding";
import {
  CARD_BACKGROUND_FRAME,
  CARD_FONT_FAMILY,
  CARD_MIN_HEIGHT_CLASS_NAME,
  CARD_PADDING_CLASS_NAME,
  CARD_WIDTH_CLASS_NAME,
  TRAITS_BESIDE_BRANDING_MAX,
} from "./ShortResultsCard.constants";
import type { ShortResultsCardProps } from "./ShortResultsCard.types";
import { ShortResultsFunding } from "./ShortResultsFunding/ShortResultsFunding";
import { ShortResultsIdentity } from "./ShortResultsIdentity/ShortResultsIdentity";
import { ShortResultsMatches } from "./ShortResultsMatches/ShortResultsMatches";
import { ShortResultsPanel } from "./ShortResultsPanel/ShortResultsPanel";
import { ShortResultsPosition } from "./ShortResultsPosition/ShortResultsPosition";
import { ShortResultsTraits } from "./ShortResultsTraits/ShortResultsTraits";
import { getCardLayout } from "./utils/getCardLayout";
import { useCardDescription } from "./utils/useCardDescription";

// The result on one picture: who the taker is, where they stand, their axes,
// their closest matches and their traits, always in this order, and the name
// of the site and of the quiz at the end, which are always there. A part the
// quiz has nothing for is left out and the card is that much shorter, down to
// a square; with little to show, what there is grows until it fills one. A quiz
// with a funding tag has the signs of the programme under all of it, by the same
// rule as its page (`getQuizFunding`).
//
// It stands on the generated background of the quiz, drawn for one given size
// and not for a measured one, so it is there from the first render and is the
// same picture wherever the card is shown.
//
// The very same element is shown on screen and saved as the image. Its width
// is fixed, and it is one image with one description.
export const ShortResultsCard = ({
  results,
  quizName,
  background,
  tags,
  ref,
}: ShortResultsCardProps) => {
  const { identity, position, axes, matches, traits } = results;
  const funding = getQuizFunding(tags);
  const description = useCardDescription(results, quizName, funding);
  const { identity: identitySize, zoom } = getCardLayout(
    results,
    quizName,
    funding.length,
  );
  const isRow = identitySize === "row";
  const hasBlocks =
    position !== undefined || axes.length > 0 || matches.length > 0;
  const isBrandingBeside =
    traits.length > 0 && traits.length <= TRAITS_BESIDE_BRANDING_MAX;

  useEffect(loadEmojiFont, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={description}
      data-testid="short-results-card"
      className={`relative isolate flex flex-col overflow-hidden text-gi-primary ${CARD_WIDTH_CLASS_NAME} ${CARD_MIN_HEIGHT_CLASS_NAME} ${CARD_PADDING_CLASS_NAME}`}
      style={{ fontFamily: CARD_FONT_FAMILY }}
    >
      <div className="absolute inset-0 -z-10">
        <QuizBackground
          {...background}
          mode="dark"
          frame={CARD_BACKGROUND_FRAME}
        />
      </div>
      <ShortResultsPanel
        background={background}
        hasBlocks={hasBlocks}
        programmes={funding.length}
      >
        <div
          className={`flex flex-1 flex-col gap-3 ${isRow ? "" : "justify-evenly"}`}
        >
          {identity && (
            <ShortResultsIdentity
              result={identity.result}
              size={identitySize}
            />
          )}
          {hasBlocks && (
            <div className={`flex flex-col gap-3 ${isRow ? "my-auto" : ""}`}>
              {position && <ShortResultsPosition module={position} />}
              {axes.length > 0 && (
                <ShortResultsAxes
                  axes={axes}
                  zoom={zoom}
                  isAlone={!identity && matches.length === 0}
                />
              )}
              {matches.length > 0 && (
                <ShortResultsMatches
                  matches={matches}
                  zoom={zoom}
                  isStacked={zoom > 1 && axes.length === 0}
                />
              )}
            </div>
          )}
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
        {funding.length > 0 && <ShortResultsFunding funding={funding} />}
      </ShortResultsPanel>
    </div>
  );
};
