import { useLingui } from "@lingui/react/macro";

import type { PoleSide } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";

// What a scene calls the two sides of an axis: their names, or where they
// stand.
export const usePoleNames = () => {
  const { t } = useLingui();

  return ({
    start,
    end,
  }: Pick<ResolvedAxis, "start" | "end">): Record<PoleSide, string> => ({
    start: toSingleLine(start.orientation.name) || t`Lewa strona`,
    end: toSingleLine(end.orientation.name) || t`Prawa strona`,
  });
};
