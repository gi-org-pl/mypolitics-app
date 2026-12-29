import { useLingui } from "@lingui/react/macro";
import type { PoleSide } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";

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
