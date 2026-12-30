import { useLingui } from "@lingui/react/macro";

import type { FundingMarksSet } from "@/constants/funding";
import type { ShortResults } from "@/types/short-results";
import { getCompassRows } from "@/utils/results/compass/getCompassRows";
import { getModulePosition } from "@/utils/results/compass/getModulePosition";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";
import { getShortResultsAxisNames } from "@/utils/short-results/getShortResultsAxisNames";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { describeAxis } from "./describeAxis";
import { describeEntry } from "./describeEntry";

// The card in words, in the order it is drawn: everything the picture says,
// for those who do not see it. The signs of a programme are its funding sentence.
export const useCardDescription = (
  { identity, position, axes, matches, traits }: ShortResults,
  quizName: string,
  funding: FundingMarksSet[] = [],
): string => {
  const { t, i18n } = useLingui();
  const noMatch = t`Brak dopasowania`;
  const quiz = toSingleLine(quizName);
  const title = quiz ? t`Skrócone wyniki: ${quiz}` : t`Skrócone wyniki`;

  const describeIdentity = (): string[] => {
    if (!identity) return [];
    if (!identity.result) return [noMatch];

    const confidence = Math.round(identity.result.confidence);

    return [`${identity.result.name}, ${t`${confidence}% pewności`}`];
  };

  const describePosition = (): string[] =>
    position
      ? getCompassRows(
          toNolanChartProps(position),
          getModulePosition(position),
        ).map(({ direction, name, leadName }) => {
          const { start, end } = position[direction];
          const sides = [leadName, describeAxis(start, end, position.axisScale)]
            .filter((part) => part !== "")
            .join(", ");

          return name ? `${name}: ${sides}` : sides;
        })
      : [];

  const describeAxes = (): string[] =>
    axes.map((axis) => {
      const { name } = getShortResultsAxisNames(axis);
      const sides = describeAxis(axis.start, axis.end, axis.scale);

      return axis.name && name ? `${name}: ${sides}` : sides;
    });

  return [
    title,
    ...describeIdentity(),
    ...describePosition(),
    ...describeAxes(),
    matches.map(describeEntry).join(", "),
    traits.map(({ name }) => toSingleLine(name)).join(", "),
    ...funding.map(
      ({ source, programme }) => `${i18n._(source)} ${i18n._(programme)}`,
    ),
  ]
    .filter((part) => part !== "")
    .join(". ");
};
