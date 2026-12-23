import type { Orientation, OrientationType } from "@/types/orientation";
import type { Survey } from "@/types/survey";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

// The quiz's own names of the groups of the orientation picker: a group of
// orientations of one type takes the title of the ranking module that lists
// its first orientation, so a quiz whose parties are candidates heads them
// "Kandydaci" and one of election committees "Komitety wyborcze". A type no
// ranking lists, or one whose ranking has no title, has no name here: the
// picker names it by its type.
export const getOrientationGroupLabels = (
  survey: Pick<Survey, "resultModules">,
  orientations: readonly Pick<Orientation, "id" | "type">[],
): Partial<Record<OrientationType, string>> => {
  const labels: Partial<Record<OrientationType, string>> = {};

  for (const { id, type } of orientations) {
    if (type in labels) continue;

    const title = toTrimmedText(
      survey.resultModules.find(
        (module) =>
          module.type === "horizontal_bar" &&
          module.orientationIds.includes(id),
      )?.copies.title,
    );

    if (title !== undefined) labels[type] = title;
  }

  return labels;
};
