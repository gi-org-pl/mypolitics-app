import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import {
  SAMPLE_BAR_LINE_CLASS_NAME,
  SAMPLE_NAME_CLASS_NAME,
} from "../../HomeHero.constants";
import type { HomeHeroSampleSizerProps } from "./HomeHeroSampleSizer.types";

// The unseen layout that gives the card its height: the first example - the
// disc of its symbol (no image), its name and a line for the bar (a no-break
// space: a plain one would leave the line no height) - so the card is as
// tall as the single example of the design at every width, whichever
// example it shows. Over that name, out of the flow, every name an
// example can have is laid out at the same width, so that the hero can tell
// which of them take no more height than the first one (`data-sample-name`
// and `data-sample-reference` are what it measures); the others are not
// shown at that width.
export const HomeHeroSampleSizer = ({
  ref,
  name,
  names,
}: HomeHeroSampleSizerProps) => (
  <div
    data-testid="home-hero-sample-sizer"
    className="invisible col-start-1 row-start-1 flex min-w-0 items-center gap-4 max-[360px]:gap-2 @max-[17.5rem]:flex-col @max-[17.5rem]:items-start"
  >
    <OrientationAvatar size="sample" />
    <div ref={ref} className="relative flex min-w-0 grow flex-col gap-2">
      <p data-sample-reference="" className={SAMPLE_NAME_CLASS_NAME}>
        {name}
      </p>
      <p className={SAMPLE_BAR_LINE_CLASS_NAME}>&nbsp;</p>
      {[...new Set(names)].map((candidate) => (
        <p
          key={candidate}
          data-sample-name={candidate}
          className={`absolute inset-x-0 top-0 ${SAMPLE_NAME_CLASS_NAME}`}
        >
          {candidate}
        </p>
      ))}
    </div>
  </div>
);
