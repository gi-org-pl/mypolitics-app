import { useLingui } from "@lingui/react/macro";

import type { ResolvedAxis } from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { PoleSide } from "../DoubleAxisScene.types";

// What the scene calls the two sides: their names, or where they stand.
export const usePoleNames = ({
  start,
  end,
}: Pick<ResolvedAxis, "start" | "end">): Record<PoleSide, string> => {
  const { t } = useLingui();

  return {
    start: toSingleLine(start.orientation.name) || t`Lewa strona`,
    end: toSingleLine(end.orientation.name) || t`Prawa strona`,
  };
};
