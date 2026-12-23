import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { useNameList } from "@/utils/module-scene/useNameList";

import { RACE_SUPPORTERS } from "../HorizontalBarScene.constants";

// The sample statements of the race: each names everyone it speaks for.
export const useRaceStatements = (names: readonly string[]): string[] => {
  const { t } = useLingui();
  const toList = useNameList();

  return RACE_SUPPORTERS[names.length].map((places) => {
    const list = toList(places.map((place) => names[place]));

    return t`${plural(places.length, {
      one: `W tej sprawie rację ma ${list}.`,
      few: `W tej sprawie rację mają ${list}.`,
      many: `W tej sprawie rację mają ${list}.`,
      other: `W tej sprawie rację mają ${list}.`,
    })}`;
  });
};
