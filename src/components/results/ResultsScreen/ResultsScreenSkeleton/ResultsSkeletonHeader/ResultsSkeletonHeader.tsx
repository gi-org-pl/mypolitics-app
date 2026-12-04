import {
  SKELETON_BAND_BLOCK_CLASS_NAME,
  SKELETON_BLOCK_CLASS_NAME,
} from "../ResultsScreenSkeleton.constants";

// The header while the result is on its way, in the shape of `ResultsHeader`:
// the grey band with the ring and two lines of the name and the confidence,
// and under it the row of the two tabs, the first one chosen.
export const ResultsSkeletonHeader = () => (
  <div data-testid="results-skeleton-header" className="w-full min-w-0">
    <div className="flex min-h-[99px] items-center gap-4 bg-gi-ash p-4 @xl:min-h-[115px] @xl:px-6 @xl:py-4.5">
      <div
        className={`size-[65px] shrink-0 ${SKELETON_BAND_BLOCK_CLASS_NAME}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className={`h-6 w-3/5 ${SKELETON_BAND_BLOCK_CLASS_NAME}`} />
        <div className={`h-4 w-2/5 ${SKELETON_BAND_BLOCK_CLASS_NAME}`} />
      </div>
    </div>
    <div className="grid grid-cols-2 border-t border-gi-dark-ash">
      <div className="flex justify-center bg-gi-ash px-4 py-2">
        <div className={`h-[19px] w-24 ${SKELETON_BAND_BLOCK_CLASS_NAME}`} />
      </div>
      <div className="flex justify-center px-4 py-2">
        <div className={`h-[19px] w-24 ${SKELETON_BLOCK_CLASS_NAME}`} />
      </div>
    </div>
  </div>
);
