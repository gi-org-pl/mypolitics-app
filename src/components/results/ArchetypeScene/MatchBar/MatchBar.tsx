import { useLingui } from "@lingui/react/macro";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import {
  MATCH_BAND_COLORS,
  MATCH_FROM,
  PARTIAL_MATCH_FROM,
  WEAK_MATCH_FROM,
} from "@/constants/results";
import type { Orientation } from "@/types/orientation";

import { MatchThreshold } from "../MatchThreshold/MatchThreshold";

interface MatchBarProps {
  orientation: Orientation;
  name: string; // what the scene calls it
  value: number;
  isNamed: boolean;
  hasWeakMatch: boolean; // false = the module names nobody below a partial match
}

// The percent of the match on the bar of the card, with a line where a
// weak, a partial and a full one start. While nobody is named, the bar shows
// nobody either: no picture, and the colour of no match.
export const MatchBar = ({
  orientation,
  name,
  value,
  isNamed,
  hasWeakMatch,
}: MatchBarProps) => {
  const { t } = useLingui();
  const shown: Orientation = isNamed
    ? { ...orientation, name }
    : { id: "match", type: "identity", name, color: MATCH_BAND_COLORS.none };

  return (
    <div className="relative w-full min-w-0 pb-5">
      <UniversalAxis
        start={{ orientation: shown, value }}
        marker={false}
        hasDetails={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-5"
      >
        {hasWeakMatch && (
          <MatchThreshold
            from={WEAK_MATCH_FROM}
            label={t`Słabe`}
            value={value}
          />
        )}
        <MatchThreshold
          from={PARTIAL_MATCH_FROM}
          label={t`Częściowe`}
          value={value}
        />
        <MatchThreshold from={MATCH_FROM} label={t`Pełne`} value={value} />
      </div>
    </div>
  );
};
