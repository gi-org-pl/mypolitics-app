import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { Orientation } from "@/types/orientation";
import type { ShortResultsAxis } from "@/types/short-results";
import { getShortResultsAxisNames } from "@/utils/short-results/getShortResultsAxisNames";

import { ShortResultsAxisName } from "../../ShortResultsAxisName/ShortResultsAxisName";

interface ShortResultsAxisHeroProps {
  axis: ShortResultsAxis;
  lead: Orientation; // of the axis
}

// The only axis of a card that has nothing else: the mark of who leads it,
// the names and the bar, as the identity of another card stands.
export const ShortResultsAxisHero = ({
  axis,
  lead,
}: ShortResultsAxisHeroProps) => (
  <div
    data-testid="short-results-axis"
    className="flex flex-col items-center gap-3 text-center"
  >
    <span className="size-18">
      <OrientationAvatar
        imageUrl={lead.imageUrl}
        avatar={lead.avatar}
        color={lead.color}
        size="fill"
      />
    </span>
    <ShortResultsAxisName {...getShortResultsAxisNames(axis)} />
    <div className="w-full text-left">
      <UniversalAxis
        start={axis.start}
        end={axis.end}
        scale={axis.scale}
        marker={axis.marker}
        hasDetails={false}
      />
    </div>
  </div>
);
