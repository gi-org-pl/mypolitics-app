import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";

import {
  SAMPLE_BAR_LINE_CLASS_NAME,
  SAMPLE_CARD_CLASS_NAME,
  SAMPLE_IDENTITY_NAME,
  SAMPLE_NAME_CLASS_NAME,
} from "../HomeHero.constants";

// The card of the example result while the identities are on their way: the
// disc, the name and the bar of `HomeHeroSampleExample`. The name of the first
// example is laid out unseen under its shape, so the card is as tall as the
// real one wherever that name wraps.
export const HomeHeroSampleSkeleton = () => (
  <div
    aria-hidden="true"
    data-testid="home-hero-sample-skeleton"
    className={`relative ${SAMPLE_CARD_CLASS_NAME}`}
  >
    <div className="flex w-full min-w-0 items-center gap-4 max-[360px]:gap-2 @max-[17.5rem]:flex-col @max-[17.5rem]:items-start">
      <SkeletonShape
        tone="dark"
        className="size-18 rounded-full @max-[17.5rem]:size-14 md:size-22"
      />
      <div className="flex min-w-0 grow flex-col gap-2">
        <div className={`relative ${SAMPLE_NAME_CLASS_NAME}`}>
          <span className="invisible">{SAMPLE_IDENTITY_NAME}</span>
          <span className="absolute inset-0 flex items-center">
            <SkeletonShape
              tone="dark"
              className="h-[0.7em] w-4/5 rounded-full"
            />
          </span>
        </div>
        <div
          className={`flex h-[1lh] items-center ${SAMPLE_BAR_LINE_CLASS_NAME}`}
        >
          <SkeletonShape
            tone="dark"
            className="h-2 w-30 rounded-full md:w-37.5"
          />
        </div>
      </div>
    </div>
    <SkeletonSweep tone="dark" index={1} />
  </div>
);
