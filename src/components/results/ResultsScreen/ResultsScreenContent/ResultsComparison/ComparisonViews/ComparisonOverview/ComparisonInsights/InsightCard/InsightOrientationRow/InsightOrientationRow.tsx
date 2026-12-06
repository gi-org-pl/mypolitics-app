import { RankedRow } from "@/components/results/RankedRow/RankedRow";

import type { InsightOrientationRowProps } from "./InsightOrientationRow.types";
import { toInsightBar } from "./utils/toInsightBar";

// One orientation of a card: its name over a bar of the taker's value, with
// the other side on it - one friend or an orientation as on the results, a
// group as a marker for each friend - so that how close everyone stands is
// seen, not read.
export const InsightOrientationRow = ({
  insight,
  others,
}: InsightOrientationRowProps) => (
  <li className="min-w-0">
    <RankedRow {...toInsightBar(insight, others)} />
  </li>
);
