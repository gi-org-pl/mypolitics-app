import { useLingui } from "@lingui/react/macro";

import { isNumber } from "@/utils/number/isNumber";

// The line under the title of a side's dialog: the value of the side, as its
// bar on the card shows it, and - where the side has several orientations -
// that their influences on the axis, the tags of the rows, add up to it. A
// side without a value says so.
export const useSideDescription = (
  axisName: string,
  value: number | undefined,
  orientationCount: number,
): string => {
  const { t } = useLingui();

  if (!isNumber(value)) {
    return axisName
      ? t`Po tej stronie osi „${axisName}” nie ma jeszcze wyniku.`
      : t`Po tej stronie osi nie ma jeszcze wyniku.`;
  }

  const percent = Math.round(value);
  const total = axisName
    ? t`Po tej stronie osi „${axisName}” masz ${percent}% punktów.`
    : t`Po tej stronie osi masz ${percent}% punktów.`;

  return orientationCount > 1
    ? `${total} ${t`Wpływ poszczególnych orientacji na oś sumuje się do tej liczby.`}`
    : total;
};
