import { useLingui } from "@lingui/react/macro";

import type { AxisEntry } from "@/types/axis";

// What a bar says of each marker of a group: the name of the friend and,
// when the bar shows numbers and the friend has one, their value.
export const useGroupDescription = (
  group: readonly AxisEntry[],
  showValues: boolean,
): string[] => {
  const { t } = useLingui();

  return group.map(({ orientation, value }) => {
    const name = orientation.name ?? "";

    return showValues && value !== undefined
      ? t`porównanie z ${name}: ${Math.round(value)}%`
      : t`porównanie z ${name}`;
  });
};
