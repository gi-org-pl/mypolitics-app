import type { CompassPlanePoint } from "@/types/results";

interface OwnPlaceProps {
  place: CompassPlanePoint; // in shares of the map's side, from its top left corner
}

const toPercent = (share: number): string => `${share * 100}%`;

// Where the person's own point was before it was moved: an empty ring of the
// size of the dot. The map is described in words without it, so it is hidden
// from assistive technology.
export const OwnPlace = ({ place }: OwnPlaceProps) => (
  <span
    aria-hidden="true"
    data-testid="own-place"
    className="pointer-events-none absolute size-6 -translate-1/2 rounded-full border-2 border-dashed border-gi-primary bg-white"
    style={{ left: toPercent(place.x), top: toPercent(place.y) }}
  />
);
