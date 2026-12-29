import type { I18n } from "@lingui/core";

import { ORIENTATION_TYPE_LABELS } from "@/constants/comparison";
import type { Orientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { NAMING_MODULE_TYPES } from "../QuizOrientations.constants";

// What a group of orientations is called, by its first one. Identities are
// called identities: the titles of their modules speak to a taker ("Do kogo
// jest Ci najbliżej?"). Any other group has the quiz's own name - the title of
// its module or of another one that lists it - because the type says little:
// the parties of one quiz are candidates and of another types of listeners.
// Without a title it has the name of the type.
export const getGroupLabel = (
  { id, type }: Pick<Orientation, "id" | "type">,
  module: ResultModule,
  modules: readonly ResultModule[],
  i18n: I18n,
): string => {
  const typeLabel = i18n._(ORIENTATION_TYPE_LABELS[type]);

  if (type === "identity") return typeLabel;

  const naming = NAMING_MODULE_TYPES.flatMap((namingType) =>
    modules.filter(
      (candidate) =>
        candidate.type === namingType && candidate.orientationIds.includes(id),
    ),
  );

  return (
    [module, ...naming]
      .map(({ copies }) => toTrimmedText(copies.title))
      .find((title) => title !== undefined) ?? typeLabel
  );
};
