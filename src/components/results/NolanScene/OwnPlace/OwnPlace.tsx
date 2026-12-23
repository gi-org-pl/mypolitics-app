import type { CompassPlanePoint } from "@/types/results";
import { getPositionStyle } from "@/utils/results/compass/getPositionStyle";

interface OwnPlaceProps {
  point: CompassPlanePoint;
}

// Where the person's own point was before it was moved: an empty ring of the
// size of the dot, at the end of the dotted line. The map is described in
// words without it, so it is hidden from assistive technology.
export const OwnPlace = ({ point }: OwnPlaceProps) => (
  <span
    aria-hidden="true"
    data-testid="own-place"
    className="pointer-events-none absolute top-(--nolan-y) left-(--nolan-x) size-6 -translate-1/2 rounded-full border-2 border-dashed border-gi-primary bg-white"
    style={getPositionStyle(point)}
  />
);
