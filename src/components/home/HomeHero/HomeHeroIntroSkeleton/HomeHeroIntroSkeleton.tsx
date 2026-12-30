import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { HERO_FACTS_CLASS_NAME } from "@/constants/hero";

import { HERO_NAME_CLASS_NAME } from "../HomeHero.constants";
import {
  FACT_WIDTHS,
  NAME_LINES,
  TEXT_LINES,
} from "./HomeHeroIntroSkeleton.constants";

// `HomeHeroIntro` while its quiz is on its way: the name, the paragraph, the
// facts and the start. The start is a shape as well: until the API names the
// quiz there is nothing to open.
export const HomeHeroIntroSkeleton = () => (
  <div
    aria-hidden="true"
    data-testid="home-hero-intro-skeleton"
    className="flex min-w-0 flex-col items-start gap-4 lg:max-w-140"
  >
    <div className={`w-full ${HERO_NAME_CLASS_NAME}`}>
      <SkeletonText tone="dark" lines={NAME_LINES} />
    </div>
    <div className="w-full text-base leading-5.5 md:text-lg md:leading-6.5">
      <SkeletonText tone="dark" lines={TEXT_LINES} />
    </div>
    <SkeletonChips
      tone="dark"
      widths={FACT_WIDTHS}
      className={HERO_FACTS_CLASS_NAME}
    />
    <SkeletonShape tone="dark" className="mt-1 h-13 w-47.5 rounded-full" />
  </div>
);
