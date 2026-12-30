import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { HERO_FACTS_CLASS_NAME } from "@/constants/hero";

import { FACT_WIDTHS, TEXT_LINES } from "./HomeHeroIntroSkeleton.constants";

// `HomeHeroIntro` while its quiz is on its way: the logo, the paragraph, the
// facts and the start. The start is a shape as well: until the API names the
// quiz there is nothing to open.
export const HomeHeroIntroSkeleton = () => (
  <div
    aria-hidden="true"
    data-testid="home-hero-intro-skeleton"
    className="flex min-w-0 flex-col items-start gap-4 lg:max-w-140"
  >
    <SkeletonShape
      tone="dark"
      className="h-7.5 w-47.5 rounded-full md:h-11 md:w-69.5"
    />
    <div className="w-full text-base leading-5.5 md:text-lg md:leading-6.5">
      <SkeletonText tone="dark" lines={TEXT_LINES} />
    </div>
    <SkeletonChips
      tone="dark"
      widths={FACT_WIDTHS}
      className={HERO_FACTS_CLASS_NAME}
    />
    <SkeletonShape tone="dark" className="mt-1 h-13 w-44 rounded-full" />
  </div>
);
