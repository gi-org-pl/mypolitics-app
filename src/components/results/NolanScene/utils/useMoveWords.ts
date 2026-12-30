import { useLingui } from "@lingui/react/macro";

import type { AnswerItem } from "@/types/module-scene";
import type { CompassPlanePoint } from "@/types/results";

// A direction is named from this part of the stronger one.
const NAMED_SHARE = 1 / 3;

type MoveWords = Pick<AnswerItem, "effect" | "effectAngle">;

// Which way an answer moved the point, in words and as the angle of an arrow.
// Nothing for an answer that did not move it.
export const useMoveWords = (): ((move: CompassPlanePoint) => MoveWords) => {
  const { t } = useLingui();

  return ({ x, y }) => {
    const across = Math.abs(x);
    const along = Math.abs(y);

    if (across === 0 && along === 0) return {};

    const words = [
      across >= along * NAMED_SHARE && (x < 0 ? t`w lewo` : t`w prawo`),
      along >= across * NAMED_SHARE && (y < 0 ? t`w dół` : t`w górę`),
    ];

    return {
      effect: words.filter(Boolean).join(t` i `),
      effectAngle: (-Math.atan2(y, x) * 180) / Math.PI,
    };
  };
};
