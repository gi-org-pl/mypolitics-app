import { useLingui } from "@lingui/react/macro";

import type { AnswerGroup, AnswerItem } from "@/types/module-scene";
import type { CompassPlanePoint } from "@/types/results";

import type { CompassAnswer } from "../NolanScene.types";
import { useMoveWords } from "./useMoveWords";

// Closer to the centre than this the result has no direction of its own.
const CENTRE_RADIUS = 0.08;

const isIdle = ({ x, y }: CompassPlanePoint) => x === 0 && y === 0;

// The answers by what they did to the point: the ones that took it towards
// the result, the ones that held it back, and the ones that left it where it
// was. A result at the centre has no way to it, so there the first two are
// one.
export const useMoveGroups = (
  answers: readonly CompassAnswer[],
  end: CompassPlanePoint,
): AnswerGroup[] => {
  const { t } = useLingui();
  const toWords = useMoveWords();
  const pick = (belongs: (move: CompassPlanePoint) => boolean): AnswerItem[] =>
    answers
      .filter(({ move }) => belongs(move))
      .map(({ questionId, thesis, answer, kind, move }) => ({
        id: questionId,
        thesis,
        answer,
        kind,
        ...toWords(move),
      }));
  // How far a move goes in the direction of the result.
  const getProgress = ({ x, y }: CompassPlanePoint) => x * end.x + y * end.y;
  const idle = {
    id: "idle",
    title: t`Bez wpływu`,
    items: pick(isIdle),
    isQuiet: true,
  };

  if (Math.hypot(end.x, end.y) < CENTRE_RADIUS)
    return [
      {
        id: "moving",
        title: t`Przesunęły punkt`,
        items: pick((move) => !isIdle(move)),
      },
      idle,
    ];

  return [
    {
      id: "towards",
      title: t`W stronę wyniku`,
      items: pick((move) => getProgress(move) > 0),
    },
    {
      id: "away",
      title: t`W przeciwną stronę`,
      items: pick((move) => !isIdle(move) && getProgress(move) <= 0),
    },
    idle,
  ];
};
