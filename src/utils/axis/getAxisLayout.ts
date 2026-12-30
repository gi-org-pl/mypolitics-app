import {
  DEFAULT_AXIS_SCALE,
  DEFAULT_MARKER_POSITION,
  DOUBLE_SIDED_COMPARISON_CLEARANCE,
  DOUBLE_SIDED_FIT_THRESHOLD,
  MAX_AXIS_VALUE,
  MIN_AXIS_VALUE,
  ONE_SIDED_COMPARISON_CLEARANCE,
  ONE_SIDED_COMPARISON_FIT_THRESHOLD,
  ONE_SIDED_FIT_THRESHOLD,
} from "@/constants/axis";
import type {
  AxisBand,
  AxisComparisonEntry,
  AxisComparisonLayout,
  AxisEntry,
  AxisLayout,
  AxisLayoutInput,
  AxisMode,
  AxisShare,
  AxisSideLayout,
  AxisValuePlacement,
} from "@/types/axis";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { clamp } from "@/utils/number/clamp";
import { isNumber } from "@/utils/number/isNumber";

import { getAxisShares } from "./getAxisShares";
import { getComparisonShare } from "./getComparisonShare";

const clampAxisValue = (value: number): number =>
  clamp(value, MIN_AXIS_VALUE, MAX_AXIS_VALUE);

type AxisEntryWithValue = AxisEntry & { value: number };

const isPresentEntry = (entry?: AxisEntry): entry is AxisEntry =>
  entry?.orientation !== undefined;

const hasEntryValue = (entry: AxisEntry): entry is AxisEntryWithValue =>
  isNumber(entry.value);

// The entry a side is laid out from. A masked bar keeps who the entry is and
// drops its value, so that nothing in the layout can differ by a value.
const getPresentEntry = (
  entry: AxisEntry | undefined,
  isMasked: boolean,
): AxisEntry | null => {
  if (!isPresentEntry(entry)) return null;

  return isMasked ? { orientation: entry.orientation } : entry;
};

const getEntryValue = (entry: AxisEntry): number =>
  hasEntryValue(entry) ? clampAxisValue(entry.value) : MIN_AXIS_VALUE;

// What a side shows when it does not share the bar with the other one.
const getOwnShare = (entry: AxisEntry): AxisShare => {
  const value = getEntryValue(entry);

  return { value, displayValue: Math.round(value) };
};

// A side with no fill shows no number - except the one side of a one-sided
// bar that has a value of zero: its "0%" stands after the cap, as any value
// too short for its fill does, so a zero is told apart from no value.
const getOwnValuePlacement = (
  mode: AxisMode,
  width: number,
  hasValue: boolean,
): AxisValuePlacement => {
  if (width <= MIN_AXIS_VALUE) {
    return mode === "one-sided" && hasValue ? "outside" : "hidden";
  }

  if (mode === "double-sided") {
    return width >= DOUBLE_SIDED_FIT_THRESHOLD ? "inside" : "hidden";
  }

  return width >= ONE_SIDED_FIT_THRESHOLD ? "inside" : "outside";
};

// `comparisonDistance` is how far the other party is drawn from the cap this
// side's number sits at, as a share of the track; null without a comparison.
// Next to a comparison a number stays only inside its fill, and only when the
// band and the other party's image cannot reach it - on a one-sided bar that
// takes a fill a little wider than the usual threshold.
const getValuePlacement = (
  mode: AxisMode,
  width: number,
  hasValue: boolean,
  comparisonDistance: number | null,
  showValues: boolean,
): AxisValuePlacement => {
  if (!showValues) return "hidden";

  const placement = getOwnValuePlacement(mode, width, hasValue);

  if (comparisonDistance === null) return placement;
  if (placement !== "inside") return "hidden";

  if (mode === "double-sided") {
    return comparisonDistance >= DOUBLE_SIDED_COMPARISON_CLEARANCE
      ? "inside"
      : "hidden";
  }

  return width >= ONE_SIDED_COMPARISON_FIT_THRESHOLD &&
    comparisonDistance >= ONE_SIDED_COMPARISON_CLEARANCE
    ? "inside"
    : "hidden";
};

const getSideLayout = (
  entry: AxisEntry,
  share: AxisShare,
  mode: AxisMode,
  width: number,
  comparisonDistance: number | null,
  showValues: boolean,
): AxisSideLayout => ({
  name: entry.orientation.name ?? "",
  imageUrl: entry.orientation.imageUrl || undefined,
  avatar: entry.orientation.avatar,
  color: getSafeColor(entry.orientation.color),
  hasValue: hasEntryValue(entry),
  ...share,
  width,
  valuePlacement: getValuePlacement(
    mode,
    width,
    hasEntryValue(entry),
    comparisonDistance,
    showValues,
  ),
});

const getSideWidths = (
  startValue: number | null,
  endValue: number | null,
): [number, number] => {
  const startWidth = startValue ?? 0;
  const endWidth = endValue ?? 0;
  const total = startWidth + endWidth;

  if (total <= MAX_AXIS_VALUE) return [startWidth, endWidth];

  const scale = MAX_AXIS_VALUE / total;

  return [startWidth * scale, endWidth * scale];
};

const getTakerPosition = (
  start: AxisSideLayout | null,
  end: AxisSideLayout | null,
): number =>
  start ? start.width : MAX_AXIS_VALUE - (end?.width ?? MIN_AXIS_VALUE);

const getComparisonBand = (
  takerPosition: number | null,
  position: number,
): AxisBand | null => {
  if (takerPosition === null) {
    return { from: MIN_AXIS_VALUE, to: MAX_AXIS_VALUE };
  }

  if (takerPosition === position) return null;

  return {
    from: Math.min(takerPosition, position),
    to: Math.max(takerPosition, position),
  };
};

// Where the other party is drawn, measured from the left end of the track.
const getComparisonPosition = (
  { value }: AxisShare,
  hasStart: boolean,
  hasEnd: boolean,
): number => (!hasStart && hasEnd ? MAX_AXIS_VALUE - value : value);

// A track that is hatched whole leaves no number clear, whichever side it is.
const getComparisonDistance = (
  side: "start" | "end",
  position: number | null,
  isTrackHatched: boolean,
): number | null => {
  if (position === null) return null;
  if (isTrackHatched) return MIN_AXIS_VALUE;

  return side === "start" ? position : MAX_AXIS_VALUE - position;
};

const getComparisonLayout = (
  { orientation }: AxisComparisonEntry,
  share: AxisShare,
  position: number,
  takerPosition: number | null,
): AxisComparisonLayout => ({
  name: orientation.name ?? "",
  imageUrl: orientation.imageUrl || undefined,
  avatar: orientation.avatar,
  color: getSafeColor(orientation.color),
  ...(orientation.type === "person" && { isPerson: true }),
  ...share,
  position,
  band: getComparisonBand(takerPosition, position),
});

const getMarker = (marker: AxisLayoutInput["marker"]): number | null => {
  if (marker === false) return null;
  if (!isNumber(marker)) return DEFAULT_MARKER_POSITION;

  return clampAxisValue(marker);
};

const getMode = (hasStart: boolean, hasEnd: boolean): AxisMode => {
  if (hasStart && hasEnd) return "double-sided";
  if (hasStart || hasEnd) return "one-sided";

  return "empty";
};

export const getAxisLayout = ({
  start,
  end,
  scale = DEFAULT_AXIS_SCALE,
  comparison,
  marker,
  showValues = true,
  isMasked = false,
}: AxisLayoutInput): AxisLayout => {
  const presentStart = getPresentEntry(start, isMasked);
  const presentEnd = getPresentEntry(end, isMasked);
  const presentComparison =
    !isMasked && isPresentEntry(comparison) ? comparison : null;
  const mode = getMode(presentStart !== null, presentEnd !== null);
  const isDoubleSided = mode === "double-sided";
  const shares = isDoubleSided
    ? getAxisShares(presentStart?.value, presentEnd?.value, scale)
    : null;
  const comparisonShare =
    presentComparison &&
    getComparisonShare(presentComparison, isDoubleSided, scale);
  const taker = presentStart ?? presentEnd;
  const isTrackHatched =
    taker === null ||
    !hasEntryValue(taker) ||
    (isDoubleSided && scale === "proportional" && shares === null);
  const comparisonPosition =
    comparisonShare &&
    getComparisonPosition(
      comparisonShare,
      presentStart !== null,
      presentEnd !== null,
    );

  const [startWidth, endWidth] = shares
    ? [shares.start.value, shares.end.value]
    : getSideWidths(
        presentStart && getEntryValue(presentStart),
        presentEnd && getEntryValue(presentEnd),
      );

  const startLayout = presentStart
    ? getSideLayout(
        presentStart,
        shares?.start ?? getOwnShare(presentStart),
        mode,
        startWidth,
        getComparisonDistance("start", comparisonPosition, isTrackHatched),
        showValues,
      )
    : null;
  const endLayout = presentEnd
    ? getSideLayout(
        presentEnd,
        shares?.end ?? getOwnShare(presentEnd),
        mode,
        endWidth,
        getComparisonDistance("end", comparisonPosition, isTrackHatched),
        showValues,
      )
    : null;

  return {
    mode,
    start: startLayout,
    end: endLayout,
    marker: isMasked ? null : getMarker(marker),
    comparison:
      presentComparison && comparisonShare && comparisonPosition !== null
        ? getComparisonLayout(
            presentComparison,
            comparisonShare,
            comparisonPosition,
            isTrackHatched ? null : getTakerPosition(startLayout, endLayout),
          )
        : null,
    ...(isMasked ? { isMasked } : {}),
  };
};
