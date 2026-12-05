import { SKELETON_BLOCK_CLASS_NAME } from "../../ResultsScreenSkeleton.constants";
import type { ResultsSkeletonCardProps } from "../../ResultsScreenSkeleton.types";

// A module card while the result is on its way: the frame of `ModuleWrapper`
// - the title bar, the line under it - over bars or a map.
export const ResultsSkeletonCard = ({ shape }: ResultsSkeletonCardProps) => (
  <div
    data-testid="results-skeleton-card"
    className="flex w-full min-w-0 flex-col gap-4 rounded-2xl bg-white p-4 ring-1 ring-gi-ash ring-inset"
  >
    <div className="flex h-8 items-center justify-center rounded-lg border border-gi-ash">
      <div className={`h-3 w-1/3 ${SKELETON_BLOCK_CLASS_NAME}`} />
    </div>
    <hr className="-mx-4 -mb-px border-gi-ash" />
    {shape.kind === "map" ? (
      <div
        data-testid="results-skeleton-map"
        className="aspect-square w-full rounded-xl bg-gi-ash"
      />
    ) : (
      <div className="flex flex-col gap-3">
        {shape.bars.map((width) => (
          <div
            key={width}
            data-testid="results-skeleton-bar"
            className={`h-8 ${width} ${SKELETON_BLOCK_CLASS_NAME}`}
          />
        ))}
      </div>
    )}
  </div>
);
