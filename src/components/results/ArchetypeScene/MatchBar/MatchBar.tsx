import { useLingui } from "@lingui/react/macro";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import {
  MATCH_BAND_COLORS,
  MATCH_FROM,
  PARTIAL_MATCH_FROM,
} from "@/constants/results";
import { getMatchBand } from "@/utils/results/getMatchBand";

import { MatchThreshold } from "../MatchThreshold/MatchThreshold";

interface MatchBarProps {
  name: string;
  value: number;
}

// The percent of the match on the bar of the card, in the colour of its
// band, with a line where each band starts.
export const MatchBar = ({ name, value }: MatchBarProps) => {
  const { t } = useLingui();
  const color = MATCH_BAND_COLORS[getMatchBand(value)];

  return (
    <div className="relative w-full min-w-0 pb-5">
      <UniversalAxis
        start={{
          orientation: { id: "match", type: "identity", name, color },
          value,
        }}
        marker={false}
        hasDetails={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-5"
      >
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
