import type { SkeletonSwapProps } from "./SkeletonSwap.types";
import { useIsSkeletonLeaving } from "./utils/useIsSkeletonLeaving";

// The place of content that is on its way: its skeleton, then the content.
// The content is drawn whole at the first moment it is there, never faded in
// from nothing, so it is not a moment later than it can be; the skeleton lies
// over it, clipped to its box, and dissolves (`useIsSkeletonLeaving`). It is
// the same element all the time, so its light does not start again. Content
// that is there from the start - in the prerender too - never has a skeleton.
export const SkeletonSwap = ({
  isLoading,
  skeleton,
  children,
  className = "relative w-full",
}: SkeletonSwapProps) => {
  const isLeaving = useIsSkeletonLeaving(isLoading);

  return (
    <div className={className}>
      {!isLoading && children}
      {(isLoading || isLeaving) && (
        <div
          key="skeleton"
          data-testid="skeleton-swap-skeleton"
          aria-hidden={isLeaving || undefined}
          className={
            isLeaving
              ? "pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 ease-out"
              : undefined
          }
        >
          {skeleton}
        </div>
      )}
    </div>
  );
};
