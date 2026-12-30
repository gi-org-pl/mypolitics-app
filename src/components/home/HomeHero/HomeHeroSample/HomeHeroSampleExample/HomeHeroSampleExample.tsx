import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import { clamp } from "@/utils/number/clamp";

import {
  SAMPLE_BAR_LINE_CLASS_NAME,
  SAMPLE_NAME_CLASS_NAME,
} from "../../HomeHero.constants";
import { SAMPLE_MOTION_CLASS_NAMES } from "./HomeHeroSampleExample.constants";
import type { HomeHeroSampleExampleProps } from "./HomeHeroSampleExample.types";

// One example result: the identity's symbol and name and a confidence bar
// with its percentage. It takes the whole card, on top of the example it
// replaces, and sits in the middle of the height the card keeps
// (HomeHeroSampleSizer), so nothing around it moves when the name changes.
// Where the card is narrow the bar gets shorter, never the percentage; in a
// card narrower than 280 px of content (a container query, not the viewport:
// the room in the card decides) the symbol stands over the name, which then
// has the whole width.
export const HomeHeroSampleExample = ({
  orientation,
  confidence,
  motion,
}: HomeHeroSampleExampleProps) => {
  const value = Math.round(clamp(confidence, 0, 100));

  return (
    <div
      data-testid="home-hero-sample-example"
      data-motion={motion}
      className={`col-start-1 row-start-1 flex min-w-0 items-center gap-4 max-[360px]:gap-2 @max-[17.5rem]:flex-col @max-[17.5rem]:items-start ${SAMPLE_MOTION_CLASS_NAMES[motion]}`}
      style={
        motion === "none"
          ? undefined
          : { transitionDuration: `${HOME_HERO_SAMPLE_SLIDE_MS}ms` }
      }
    >
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        avatar={orientation.avatar}
        color={orientation.color}
        size="sample"
      />
      <div className="flex min-w-0 flex-col gap-2">
        <p
          data-testid="home-hero-sample-name"
          className={SAMPLE_NAME_CLASS_NAME}
        >
          {orientation.name}
        </p>
        <p
          className={`flex items-center gap-2.5 ${SAMPLE_BAR_LINE_CLASS_NAME}`}
        >
          <span className="h-2 w-30 min-w-0 overflow-hidden rounded-full bg-white/20 md:w-37.5 forced-colors:border forced-colors:border-[color:CanvasText]">
            <span
              data-testid="home-hero-sample-bar"
              className="block h-full rounded-full bg-white forced-colors:bg-[color:CanvasText]"
              style={{ width: `${value}%` }}
            />
          </span>
          <span>{`${value}%`}</span>
        </p>
      </div>
    </div>
  );
};
