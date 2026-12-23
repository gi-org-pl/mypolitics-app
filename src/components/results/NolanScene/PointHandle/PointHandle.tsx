import { useLingui } from "@lingui/react/macro";
import { type KeyboardEvent, type MouseEvent, useRef } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import { getPositionStyle } from "@/utils/results/compass/getPositionStyle";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { stepPoint } from "../utils/stepPoint";
import { CHEVRONS, KEY_STEPS } from "./PointHandle.constants";
import type { PointHandleProps } from "./PointHandle.types";
import { getPointAt } from "./utils/getPointAt";
import { usePointDrag } from "./utils/usePointDrag";

// The handle of the dot on the map: a white ring around it with an arrow in
// every direction it can go. It is dragged, moved with the arrow keys, or
// sent to the place of the map that was pressed. Only the ring itself keeps
// the page from scrolling under a finger, so a phone still scrolls over the
// rest of the map.
export const PointHandle = (props: PointHandleProps) => {
  const { point, description, onMove } = props;
  const { t } = useLingui();
  const mapRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const dragHandlers = usePointDrag(mapRef, props);

  const handleMapClick = (event: MouseEvent<HTMLDivElement>) => {
    if (handleRef.current?.contains(event.target as Node)) return;

    onMove(
      stepPoint(
        getPointAt(event, event.currentTarget.getBoundingClientRect()),
        { x: 0, y: 0 },
      ),
    );
    handleRef.current?.focus({ preventScroll: true });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key];

    if (!step) return;

    event.preventDefault();
    onMove(stepPoint(point, step));
  };

  return (
    <div
      ref={mapRef}
      data-testid="point-map"
      onClick={handleMapClick}
      className="absolute inset-0 cursor-pointer touch-manipulation rounded-xl"
    >
      <div
        ref={handleRef}
        role="slider"
        tabIndex={0}
        aria-label={t`Punkt na mapie`}
        aria-valuemin={-1}
        aria-valuemax={1}
        aria-valuenow={point.x}
        aria-valuetext={description}
        onKeyDown={handleKeyDown}
        {...dragHandlers}
        className={`absolute top-(--nolan-y) left-(--nolan-x) size-11 -translate-1/2 cursor-grab touch-none rounded-full border-10 border-white text-gi-primary shadow-md outline-offset-2 outline-gi-primary focus-visible:outline-2 focus-visible:outline-solid active:cursor-grabbing ${MOVE_CLASS_NAME}`}
        style={getPositionStyle(point)}
      >
        {CHEVRONS.map(({ side, className }) => (
          <span
            key={side}
            aria-hidden="true"
            className={`absolute h-1.5 w-2 mask-contain ${className} ${BUTTON_ICON_MASK_CLASS_NAME}`}
            style={getIconMaskStyle(chevronIcon)}
          />
        ))}
      </div>
    </div>
  );
};
