import type { ShortResults } from "@/types/short-results";
import { getShortResultsAxisNames } from "@/utils/short-results/getShortResultsAxisNames";
import { toSingleLine } from "@/utils/text/toSingleLine";

import {
  CARD_LAYOUTS,
  PARTS_GAP,
  SINGLE_COLUMN_AXES_MAX,
  SQUARE_ROOM,
  TRAITS_BESIDE_BRANDING_MAX,
} from "../ShortResultsCard.constants";
import type {
  ShortResultsIdentitySize,
  ShortResultsLayout,
} from "../ShortResultsCard.types";
import { getFundingHeight } from "./getFundingHeight";
import { getTextLines } from "./getTextLines";

// Every number is in px of the card at its own size.
const CONTENT_WIDTH = 536;
const BAR_HEIGHT = 32;
const NAME_LINE_HEIGHT = 20;
const NAME_SIZE = 16;
const POSITION_HEIGHT = 140;
const TRAITS_PADDING = 24;
const TRAIT_LINE_HEIGHT = 40;
const BRANDING_HEIGHT = 48;
const BRANDING_NAME_WIDTH = 350;
const STACKED_BRANDING_HEIGHT = 73;
const IDENTITY_ROW_HEIGHT = 73;

const IDENTITY_SIZES: Record<
  Exclude<ShortResultsIdentitySize, "row">,
  { rest: number; fontSize: number; lineHeight: number }
> = {
  medium: { rest: 138, fontSize: 30, lineHeight: 36 },
  large: { rest: 178, fontSize: 36, lineHeight: 44 },
  huge: { rest: 251, fontSize: 48, lineHeight: 56 },
};

const sum = (heights: number[]): number =>
  heights.reduce((total, height) => total + height, 0);

const getIdentityHeight = (
  { identity }: ShortResults,
  size: ShortResultsIdentitySize,
): number => {
  if (!identity) return 0;
  if (size === "row") return IDENTITY_ROW_HEIGHT;

  const { rest, fontSize, lineHeight } = IDENTITY_SIZES[size];
  const name = identity.result?.name ?? "";

  return rest + getTextLines(name, fontSize, CONTENT_WIDTH) * lineHeight;
};

const getBlockHeight = (rows: number[], zoom: number): number =>
  (zoom > 1 ? 48 : 32) + (sum(rows) + PARTS_GAP * (rows.length - 1)) * zoom;

const getAxesHeight = ({ axes }: ShortResults, zoom: number): number => {
  if (axes.length === 0) return 0;

  const hasColumns = axes.length > SINGLE_COLUMN_AXES_MAX;
  const rows = axes
    .filter((_, index) => !hasColumns || index % 2 === 0)
    .map((axis) => {
      const { name, leadName } = getShortResultsAxisNames(axis);
      const names = NAME_LINE_HEIGHT * (name && leadName ? 2 : 1);

      return hasColumns || zoom > 1
        ? names + 4 + BAR_HEIGHT
        : Math.max(names, BAR_HEIGHT);
    });

  return getBlockHeight(rows, zoom);
};

const getMatchesHeight = (
  { axes, matches }: ShortResults,
  zoom: number,
): number => {
  if (matches.length === 0) return 0;

  const isStacked = zoom > 1 && axes.length === 0;
  const width = CONTENT_WIDTH / zoom / (isStacked ? 1 : matches.length) - 24;
  const cells = matches.map(
    ({ orientation }) =>
      getTextLines(toSingleLine(orientation.name), NAME_SIZE, width) *
        NAME_LINE_HEIGHT +
      4 +
      BAR_HEIGHT,
  );

  return getBlockHeight(isStacked ? cells : [Math.max(...cells)], zoom);
};

const getEndHeight = ({ traits }: ShortResults, quizName: string): number => {
  const nameLines = getTextLines(
    toSingleLine(quizName),
    NAME_SIZE,
    BRANDING_NAME_WIDTH,
  );
  const branding = BRANDING_HEIGHT + (nameLines - 1) * NAME_LINE_HEIGHT;

  if (traits.length === 0) return branding;

  const isBeside = traits.length <= TRAITS_BESIDE_BRANDING_MAX;
  const lines = Math.ceil(traits.length / (isBeside ? 2 : 4));
  const block = TRAITS_PADDING + lines * TRAIT_LINE_HEIGHT;

  return isBeside ? Math.max(block, STACKED_BRANDING_HEIGHT) : block + branding;
};

// How large the parts of the card are drawn: as large as it stays a square
// with them, so that a quiz with little to say still fills its picture. The
// heights are reckoned from the content and not measured, so the card has its
// layout from the first render; a part that wraps more than reckoned only
// makes the card a little taller.
export const getCardLayout = (
  results: ShortResults,
  quizName: string,
  programmes = 0, // that paid for the quiz
): ShortResultsLayout => {
  const isFitting = ({ identity, zoom }: ShortResultsLayout): boolean => {
    // The map of the compass and its bars have one size.
    if (results.position && zoom > 1) return false;

    const parts = [
      getIdentityHeight(results, identity),
      results.position ? POSITION_HEIGHT : 0,
      getAxesHeight(results, zoom),
      getMatchesHeight(results, zoom),
      getEndHeight(results, quizName),
      getFundingHeight(programmes),
    ].filter((height) => height > 0);

    return sum(parts) + PARTS_GAP * (parts.length - 1) <= SQUARE_ROOM;
  };

  return CARD_LAYOUTS.find(isFitting) ?? CARD_LAYOUTS[CARD_LAYOUTS.length - 1];
};
