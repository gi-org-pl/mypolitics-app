import { useLingui } from "@lingui/react/macro";

import { NolanMap } from "@/components/results/NolanMap/NolanMap";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { useMapDescription } from "@/utils/results/compass-title/useMapDescription";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

import { SIDE_CLASS_NAMES } from "./HolidayCompass.constants";
import type { HolidayCompassProps } from "./HolidayCompass.types";

// The map of a real result with the point of the example quiz, and the sides
// of its two axes at the edges.
export const HolidayCompass = ({
  horizontal,
  vertical,
}: HolidayCompassProps) => {
  const { t } = useLingui();
  const position = getNolanPosition(
    { start: horizontal.start.value, end: horizontal.end.value },
    { start: vertical.start.value, end: vertical.end.value },
  );
  const sides = [
    horizontal.start,
    horizontal.end,
    vertical.start,
    vertical.end,
  ];
  const horizontalName = `${horizontal.start.orientation.name} - ${horizontal.end.orientation.name}`;
  const verticalName = `${vertical.start.orientation.name} - ${vertical.end.orientation.name}`;
  const description = useMapDescription({
    title: t`Kompas`,
    horizontalName,
    verticalName,
    position,
  });

  return (
    <NolanMap
      description={description}
      horizontalName={horizontalName}
      verticalName={verticalName}
      position={position}
      otherPosition={null}
    >
      {sides.map(({ orientation }, index) => (
        <span
          key={orientation.id}
          className={`absolute flex ${SIDE_CLASS_NAMES[index]}`}
        >
          <OrientationAvatar
            color={orientation.color}
            avatar={orientation.avatar}
            size="regular"
          />
        </span>
      ))}
    </NolanMap>
  );
};
