import { useLingui } from "@lingui/react/macro";

import type { PlacedPerson } from "../UniversalAxis.types";

// What a bar says of each marker of a group: the name of the friend and, when
// the bar shows numbers, theirs.
export const useGroupDescription = (
  group: readonly PlacedPerson[],
  showValues: boolean,
): string[] => {
  const { t } = useLingui();

  return group.map(({ orientation, displayValue: value }) => {
    const name = orientation.name ?? "";

    return showValues
      ? t`porównanie z ${name}: ${value}%`
      : t`porównanie z ${name}`;
  });
};
