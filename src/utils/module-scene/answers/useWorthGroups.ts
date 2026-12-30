import { useLingui } from "@lingui/react/macro";

import type { AnswerGroup, OrientationAnswer } from "@/types/module-scene";

import { toAnswerItem } from "./toAnswerItem";

// The questions of one orientation in two groups: the ones that gave it
// points, with how many of how many, then the ones that gave none.
export const useWorthGroups = (
  answers: readonly OrientationAnswer[],
): AnswerGroup[] => {
  const { t, i18n } = useLingui();
  const toNumber = (value: number) =>
    i18n.number(value, { maximumFractionDigits: 2 });

  return [
    {
      id: "worth",
      title: t`Z punktami`,
      items: answers
        .filter(({ points }) => points > 0)
        .map((answer) => {
          const points = toNumber(answer.points);
          const maximum = toNumber(answer.maximum);

          return toAnswerItem(answer, t`${points} z ${maximum} pkt`);
        }),
    },
    {
      id: "idle",
      title: t`Bez punktów`,
      items: answers
        .filter(({ points }) => points === 0)
        .map((answer) => toAnswerItem(answer)),
      isQuiet: true,
    },
  ];
};
