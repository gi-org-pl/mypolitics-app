import { useLingui } from "@lingui/react/macro";

import type { Orientation } from "@/types/orientation";
import { toSingleLine } from "@/utils/text/toSingleLine";

// What a scene calls an orientation: its name on one line, or a neutral word
// for one that has none yet.
export const useSceneName = ({ name }: Pick<Orientation, "name">): string => {
  const { t } = useLingui();

  return toSingleLine(name) || t`Wynik`;
};
