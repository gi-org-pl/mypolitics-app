import type { ResultsSkeletonColumnProps } from "../ResultsScreenSkeleton.types";
import { ResultsSkeletonCard } from "../ResultsSkeletonCard/ResultsSkeletonCard";

// One column of module cards while the result is on its way. On a narrow
// sheet the two columns simply follow each other.
export const ResultsSkeletonColumn = ({
  cards,
}: ResultsSkeletonColumnProps) => (
  <div
    data-testid="results-skeleton-column"
    className="flex min-w-0 flex-col gap-4"
  >
    {cards.map((shape) => (
      <ResultsSkeletonCard key={shape.id} shape={shape} />
    ))}
  </div>
);
