import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";

import type { MultiAxisIllustrationAxisProps } from "../MultiAxisIllustration.types";

// One axis of the illustrated group. A narrower axis stands a little in from
// the edge, under the main one, as the rows of an open group do.
export const MultiAxisIllustrationAxis = ({
  axis,
  isNarrow = false,
}: MultiAxisIllustrationAxisProps) => (
  <div
    data-testid="multi-axis-illustration-axis"
    className={`w-full min-w-0 ${isNarrow ? "pl-4" : ""}`}
  >
    <UniversalAxis
      start={{ orientation: axis.start, value: axis.value }}
      end={{ orientation: axis.end, value: 100 - axis.value }}
      showValues={false}
    />
  </div>
);
