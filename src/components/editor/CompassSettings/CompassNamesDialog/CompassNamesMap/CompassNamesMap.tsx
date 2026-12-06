import { getNolanColorStyle } from "@/utils/style/getNolanColorStyle";

import { COMPASS_CORNERS } from "../../CompassSettings.constants";
import type { CompassNamesMapProps } from "./CompassNamesMap.types";

// The small compass of the names editor: the four corners in pale tints of
// their colours, the corner whose names are being typed outlined. It only
// shows where a name goes, so it is hidden from assistive technology.
export const CompassNamesMap = ({
  colors,
  activeCorner,
}: CompassNamesMapProps) => (
  <div
    aria-hidden
    className="grid size-30 shrink-0 grid-cols-2 grid-rows-2 overflow-hidden rounded-xs border border-gi-ash"
  >
    {COMPASS_CORNERS.map(({ key }) => (
      <div
        key={key}
        data-testid={`compass-names-corner-${key}`}
        data-active={key === activeCorner}
        className={`bg-(--nolan-color)/25 ${key === activeCorner ? "ring-2 ring-gi-primary ring-inset" : ""}`}
        style={getNolanColorStyle(colors[key])}
      />
    ))}
  </div>
);
