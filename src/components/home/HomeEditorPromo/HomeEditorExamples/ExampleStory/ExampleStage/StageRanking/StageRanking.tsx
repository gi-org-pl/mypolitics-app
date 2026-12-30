import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import { AMBIENT_PACE_CLASS_NAME } from "@/constants/motion";

import type { ExampleStageProps } from "../ExampleStage.types";

// The rows of a ranking. A bar grows as far as the person who got the most
// there, while the people come to stand on it.
export const StageRanking = ({
  stage,
  orientations,
  hasResults,
}: ExampleStageProps<"ranking">) => (
  <div
    className={`grid size-full auto-rows-fr items-center ${AMBIENT_PACE_CLASS_NAME}`}
  >
    {orientations.map((orientation) => (
      <RankedRow
        key={orientation.id}
        entry={{
          orientation,
          value: hasResults ? stage.values[orientation.id] : undefined,
        }}
        hasDetails={false}
      />
    ))}
  </div>
);
