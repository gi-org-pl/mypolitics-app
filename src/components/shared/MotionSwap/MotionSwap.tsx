import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";

import { SWAP_VIEW_ATTRIBUTE } from "./MotionSwap.constants";
import type { MotionSwapProps } from "./MotionSwap.types";
import { useSwapMotion } from "./utils/useSwapMotion";
import { useSwapViews } from "./utils/useSwapViews";

// A place where one view takes the place of another - a list of groups and
// the group that opens from it, a short description and the full one, a
// part that is shown or hidden (an empty view). When the key changes:
// - the box moves to the height of the new view, so what stands under it
//   moves smoothly instead of jumping (`AnimatedHeight`);
// - the old view stays where it was, out of the flow, and fades out over the
//   new one, clipped by the box; it can no longer be used (`inert`);
// - the new view fades in, and a part drawn in both (`data-motion-id`)
//   travels from its old place to its new one.
// Under reduced motion, and while the visitor has stopped the movement, the
// new view is simply there.
export const MotionSwap = ({ viewKey, children }: MotionSwapProps) => {
  const views = useSwapViews(viewKey, children);
  const boxRef = useSwapMotion(viewKey);

  return (
    <AnimatedHeight>
      <div ref={boxRef} className="relative">
        {views.map(({ key, renderKey, content, isLeaving }) => (
          <div
            key={renderKey}
            {...{ [SWAP_VIEW_ATTRIBUTE]: key }}
            inert={isLeaving}
            className={
              isLeaving
                ? "pointer-events-none absolute inset-x-0 top-0"
                : undefined
            }
          >
            {content}
          </div>
        ))}
      </div>
    </AnimatedHeight>
  );
};
