import type { Orientation, OrientationDetails } from "@/types/orientation";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

// What the card of an orientation tells: its name, its short description,
// and its long one to unfold. An orientation with only one of the two shows
// that one, with nothing to unfold; one with neither has its name alone. One
// with no name has no card.
export const getOrientationDetails = (
  orientation?: Orientation,
): OrientationDetails | undefined => {
  const name = toSingleLine(orientation?.name);
  const short = toTrimmedText(orientation?.description);
  const long = toTrimmedText(orientation?.fullDescription);
  const shortText = short ?? long;

  if (name === "") return undefined;
  if (shortText === undefined) return { name };

  return short && long && long !== short
    ? { name, shortText, longText: long }
    : { name, shortText };
};
