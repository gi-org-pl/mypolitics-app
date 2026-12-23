import type { QuizOrientation } from "@/types/orientation";
import type { OwnResultModule } from "@/types/results";

// The app's own list of a quiz, for the version of the quiz that is read. The
// list holds the identifiers of one version, and another version can have the
// same orientations under identifiers of its own. `listed` is the type and
// the name of each orientation by its identifier in the list. For a version
// with none of those identifiers, each is replaced by that of the orientation
// with the same type and name. Any other version gets the list as it is.
export const toVersionModules = <
  Module extends Pick<OwnResultModule, "orientationIds">,
>(
  modules: Module[],
  listed: Record<string, Pick<QuizOrientation, "type" | "name">>,
  orientations: Pick<QuizOrientation, "id" | "type" | "name">[],
): Module[] => {
  if (orientations.some(({ id }) => Object.hasOwn(listed, id))) return modules;

  const toVersionId = (listedId: string) =>
    orientations.find(
      ({ type, name }) =>
        type === listed[listedId]?.type && name === listed[listedId].name,
    )?.id ?? listedId;

  return modules.map((module) => ({
    ...module,
    orientationIds: module.orientationIds?.map(toVersionId),
  }));
};
