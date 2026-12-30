import { useLingui } from "@lingui/react/macro";

import { isNumber } from "@/utils/number/isNumber";

// The line under the title of a side's dialog: the percent of the points the
// side could get, whatever scale its bar has on the card, and - where several
// orientations make it up - that their influences on the axis, the tags of the
// rows, add up to it. A side without a value says so.
export const useSideDescription = (
  axisName: string,
  value: number | undefined,
  isSumOfInfluences: boolean,
): string => {
  const { t } = useLingui();

  if (!isNumber(value)) {
    return axisName
      ? t`Po tej stronie osi „${axisName}” nie ma jeszcze wyniku.`
      : t`Po tej stronie osi nie ma jeszcze wyniku.`;
  }

  const percent = Math.round(value);
  const total = axisName
    ? t`Po tej stronie osi „${axisName}” wynik to ${percent}% możliwych punktów.`
    : t`Po tej stronie osi wynik to ${percent}% możliwych punktów.`;

  return isSumOfInfluences
    ? `${total} ${t`Wpływ poszczególnych orientacji na oś sumuje się do tej liczby.`}`
    : total;
};
