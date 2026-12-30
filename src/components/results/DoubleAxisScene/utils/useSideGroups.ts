import { useLingui } from "@lingui/react/macro";

import type {
  AnswerGroup,
  OrientationAnswer,
  PoleSide,
} from "@/types/module-scene";
import { toAnswerItem } from "@/utils/module-scene/answers/toAnswerItem";

import { OTHER_SIDE } from "../DoubleAxisScene.constants";

// The answers behind an axis by what they did: the ones that gave points to
// the picked side, the ones for the other side, and the ones that gave
// nothing to either. An answer that speaks for both sides is under both.
export const useSideGroups = (
  answers: Record<PoleSide, OrientationAnswer[]>,
  names: Record<PoleSide, string>,
  picked: PoleSide,
): AnswerGroup[] => {
  const { t, i18n } = useLingui();
  const isWorth = ({ points }: OrientationAnswer) => points > 0;
  const worthIds = new Set(
    [...answers.start, ...answers.end]
      .filter(isWorth)
      .map(({ questionId }) => questionId),
  );
  const idle = new Map(
    [...answers.start, ...answers.end]
      .filter(({ questionId }) => !worthIds.has(questionId))
      .map((answer) => [answer.questionId, toAnswerItem(answer)]),
  );
  const toGroup = (side: PoleSide): AnswerGroup => {
    const name = names[side];

    return {
      id: side,
      title: t`Punkty dla: ${name}`,
      items: answers[side].filter(isWorth).map((answer) => {
        const points = i18n.number(answer.points, { maximumFractionDigits: 2 });

        return toAnswerItem(answer, t`${points} pkt`);
      }),
    };
  };

  return [
    toGroup(picked),
    toGroup(OTHER_SIDE[picked]),
    {
      id: "idle",
      title: t`Bez punktów`,
      items: [...idle.values()],
      isQuiet: true,
    },
  ];
};
