import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import { clamp } from "@/utils/number/clamp";

import {
  SAMPLE_BAR_LINE_CLASS_NAME,
  SAMPLE_MOTION_CLASS_NAMES,
  SAMPLE_NAME_CLASS_NAME,
} from "./HomeHeroSampleExample.constants";
import type { HomeHeroSampleExampleProps } from "./HomeHeroSampleExample.types";

// One example result: the identity's symbol and name and a confidence bar
// with its percentage. It takes the whole card, on top of the example it
// replaces. Under its name and bar every name an example can have is laid
// out unseen, with a line for the bar, so the card is always as tall as the
// longest name needs and nothing around it moves when the name changes; the
// name and the bar it shows sit in the middle of that height.
export const HomeHeroSampleExample = ({
  orientation,
  confidence,
  motion,
  names,
}: HomeHeroSampleExampleProps) => {
  const value = Math.round(clamp(confidence, 0, 100));

  return (
    <div
      data-testid="home-hero-sample-example"
      data-motion={motion}
      className={`col-start-1 row-start-1 flex min-w-0 items-center gap-4 ${SAMPLE_MOTION_CLASS_NAMES[motion]}`}
      style={
        motion === "none"
          ? undefined
          : { transitionDuration: `${HOME_HERO_SAMPLE_SLIDE_MS}ms` }
      }
    >
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        color={orientation.color}
        size="sample"
      />
      <div className="grid min-w-0 grid-cols-1">
        {[...new Set(names)].map((name) => (
          <div
            key={name}
            data-testid="home-hero-sample-sizer"
            className="invisible col-start-1 row-start-1 flex flex-col gap-2"
          >
            <p className={SAMPLE_NAME_CLASS_NAME}>{name}</p>
            <p className={SAMPLE_BAR_LINE_CLASS_NAME}>{" "}</p>
          </div>
        ))}
        <div className="col-start-1 row-start-1 flex min-w-0 flex-col gap-2 self-center">
          <p
            data-testid="home-hero-sample-name"
            className={SAMPLE_NAME_CLASS_NAME}
          >
            {orientation.name}
          </p>
          <p
            className={`flex items-center gap-2.5 ${SAMPLE_BAR_LINE_CLASS_NAME}`}
          >
            <span className="h-2 w-30 shrink-0 overflow-hidden rounded-full bg-white/20 md:w-37.5 forced-colors:border forced-colors:border-[color:CanvasText]">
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
    </div>
  );
};
