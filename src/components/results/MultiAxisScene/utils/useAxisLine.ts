import { useLingui } from "@lingui/react/macro";

import type { PlayedAxis } from "../MultiAxisScene.types";

// What the scene says: the rule before the first answer, then which axis the
// last one was about.
export const useAxisLine = (
  axes: readonly PlayedAxis[],
  answered: number,
): string => {
  const { t } = useLingui();

  if (answered === 0) return t`Każda oś ma swoje pytania.`;

  const { label } = axes[(answered - 1) % axes.length];

  return t`Ta odpowiedź dotyczy tylko osi „${label}”.`;
};
