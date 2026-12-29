import type { I18n } from "@lingui/core";

import type { Survey } from "@/types/survey";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";
import { isOrientationShown } from "@/utils/results/isOrientationShown";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { QuizOrientationGroup } from "../QuizOrientations.types";
import { getGroupLabel } from "./getGroupLabel";
import { getModuleOrientationIds } from "./getModuleOrientationIds";
import { sortModulesByRelevance } from "./sortModulesByRelevance";

// Every orientation the result of a quiz can show, in groups: one per result
// module, from the main result on, without what an earlier one already has.
// Modules whose orientations go by one name make one group.
//
// Hidden orientations and ones no module shows are left out. Two of a group
// with one name are listed once - a quiz can hold variants of an identity
// under one name - and so are two of different groups that also have one
// description. Where an orientation has a female and a male form, a group
// shows them in turn, starting with the female one.
export const getOrientationGroups = (
  {
    orientations,
    axes,
    resultModules,
  }: Pick<Survey, "orientations" | "axes" | "resultModules">,
  i18n: I18n,
): QuizOrientationGroup[] => {
  const visible = new Map(
    orientations.filter(isOrientationShown).map((each) => [each.id, each]),
  );
  const groups = new Map<string, QuizOrientationGroup>();
  const taken = new Set<string>();

  for (const module of sortModulesByRelevance(resultModules)) {
    const added = getModuleOrientationIds(module, axes)
      .map((id) => visible.get(id))
      .filter((orientation) => orientation !== undefined)
      .filter(({ id }) => !taken.has(id));

    if (added.length === 0) continue;

    const label = getGroupLabel(added[0], module, resultModules, i18n);
    const group = groups.get(label) ?? { label, orientations: [] };

    for (const orientation of added) {
      const shown = toDisplayOrientation(
        orientation,
        group.orientations.length % 2 === 0 ? "female" : "male",
      );
      const name = toSingleLine(shown.name);
      const keys = [
        orientation.id,
        JSON.stringify({ label, name }),
        JSON.stringify({ name, text: toSingleLine(shown.description) }),
      ];

      if (name !== "" && !keys.some((key) => taken.has(key))) {
        group.orientations.push(shown);
      }

      for (const key of keys) taken.add(key);
    }

    if (group.orientations.length > 0) groups.set(label, group);
  }

  return [...groups.values()];
};
