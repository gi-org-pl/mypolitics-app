import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { ShortResultsAxis } from "@/types/short-results";
import { getShortResultsAxisNames } from "@/utils/short-results/getShortResultsAxisNames";

import { ShortResultsAxisName } from "../../ShortResultsAxisName/ShortResultsAxisName";

interface ShortResultsAxisRowProps {
  axis: ShortResultsAxis;
}

// One axis on a line: the symbol of who leads it, the names, the bar. An axis
// nobody leads has an empty disc.
export const ShortResultsAxisRow = ({ axis }: ShortResultsAxisRowProps) => (
  <div
    data-testid="short-results-axis"
    className="grid grid-cols-[2rem_minmax(0,1fr)_18rem] items-center gap-4"
  >
    {axis.lead ? (
      <OrientationAvatar
        imageUrl={axis.lead.imageUrl}
        avatar={axis.lead.avatar}
        color={axis.lead.color}
        size="regular"
      />
    ) : (
      <span className="size-8 rounded-full bg-gi-dark-ash" />
    )}
    <ShortResultsAxisName {...getShortResultsAxisNames(axis)} />
    <UniversalAxis
      start={axis.start}
      end={axis.end}
      scale={axis.scale}
      marker={axis.marker}
      hasDetails={false}
    />
  </div>
);
