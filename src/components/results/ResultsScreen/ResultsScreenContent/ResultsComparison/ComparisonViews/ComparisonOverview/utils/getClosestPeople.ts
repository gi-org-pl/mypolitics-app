import { ComparisonMode, type DrawnPerson } from "@/types/comparison";
import type { ResolvedHeader, ResolvedResult } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getOrientationResult } from "@/utils/comparison/orientation/getOrientationResult";
import { isNumber } from "@/utils/number/isNumber";
import { resolveHeader } from "@/utils/result-modules/leader/resolveHeader";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

import type { ComparingState } from "../../../ResultsComparison.types";
import type { ClosestPerson } from "../ClosestResults/ClosestResults.types";

// What the header of each person's own result names: the taker's, as the
// page resolved it, then every friend's, or the orientation's, resolved from
// the result its answers place it at, with how close in whole percent, as
// the header shows it. An orientation that answered too little of the quiz
// has no result and is left out. A quiz with no header has nothing to name,
// for anyone, and with the taker alone left there is nothing to set side by
// side: the module is then not shown.
export const getClosestPeople = (
  survey: Survey,
  resolved: Pick<ResolvedResult, "header">,
  { other, friends }: Pick<ComparingState, "other" | "friends">,
  people: DrawnPerson[],
): ClosestPerson[] | undefined => {
  if (!resolved.header) return undefined;

  const results =
    other.mode === ComparisonMode.Orientation
      ? [getOrientationResult(survey, other.orientation.id)]
      : friends.map(({ result }) => result);
  const headers: (ResolvedHeader | undefined)[] = [
    resolved.header,
    ...results.map((result) => result && resolveHeader({ survey, result })),
  ];

  const rows = people.flatMap((person, index) => {
    const header = headers[index];

    if (!header) return [];

    const { orientation, confidence, lowMatch } = header;
    const isNamed =
      orientation !== undefined &&
      isNumber(confidence) &&
      isNamedMatch(confidence, lowMatch);

    return [
      isNamed
        ? { person, entry: { orientation, value: Math.round(confidence) } }
        : { person },
    ];
  });

  return rows.length > 1 ? rows : undefined;
};
