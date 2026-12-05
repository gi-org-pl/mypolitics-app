import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";

import type { HorizontalBarIllustrationRowProps } from "../HorizontalBarIllustration.types";

// One row of the illustrated ranking: the bar of an orientation, without a
// number. Nothing in it is read out - the ranking says what it shows.
export const HorizontalBarIllustrationRow = ({
  orientation,
  value,
}: HorizontalBarIllustrationRowProps) => (
  <li
    aria-hidden="true"
    data-testid="horizontal-bar-illustration-row"
    className="w-full min-w-0"
  >
    <UniversalAxis
      start={{ orientation, value }}
      marker={false}
      showValues={false}
    />
  </li>
);
