import type { Orientation, OrientationDetails } from "@/types/orientation";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";
import { toSingleLine } from "@/utils/text/toSingleLine";

// What the dialog of an orientation tells beyond the name that is already in
// the list, or nothing: there is no description, or it only repeats the name.
export const getTellingDetails = (
  orientation?: Orientation,
): OrientationDetails | undefined => {
  const details = getOrientationDetails(orientation);
  const text = toSingleLine(details?.longText ?? details?.shortText);

  return text === "" || text === details?.name ? undefined : details;
};
