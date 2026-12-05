import type { Orientation } from "@/types/orientation";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

export interface OrientationDetails {
  name: string; // on one line
  slogan?: string; // on one line
  text?: string; // the full description, else the short one, as written
  websiteUrl?: string; // a web address, already checked
}

// What there is to tell about an orientation beyond its mark: its name, its
// slogan and its description - the full one where there is one. An
// orientation with no name, or with nothing but a name, has no details.
export const getOrientationDetails = (
  orientation?: Orientation,
): OrientationDetails | undefined => {
  const name = toSingleLine(orientation?.name);
  const slogan = toSingleLine(orientation?.slogan) || undefined;
  const text =
    toTrimmedText(orientation?.fullDescription) ??
    toTrimmedText(orientation?.description);

  if (name === "" || (slogan === undefined && text === undefined)) {
    return undefined;
  }

  return { name, slogan, text, websiteUrl: orientation?.websiteUrl };
};
