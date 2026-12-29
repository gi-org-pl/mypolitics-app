import { type PointerEvent, type RefObject, useRef } from "react";

import type { CompassPlanePoint } from "@/types/results";
import { skipPressClick } from "@/utils/event/skipPressClick";

import { stepPoint } from "../../utils/stepPoint";
import type { PointHandleProps } from "../PointHandle.types";
import { getPointAt } from "./getPointAt";

interface Drag {
  pointerId: number;
  offset: CompassPlanePoint; // from the pointer to the point: the handle stays where it was picked up
}

// Moving the handle with a mouse, a pen or a finger. The pointer is captured,
// so the drag goes on outside of the map and ends wherever it is let go. Only
// the pointer that picked the handle up moves it and lets it go. The click
// that may follow a drag is dropped: over the backdrop it would close the
// dialog.
export const usePointDrag = (
  mapRef: RefObject<HTMLElement | null>,
  { point, onMove, onHoldChange }: PointHandleProps,
) => {
  const dragRef = useRef<Drag | null>(null);

  const readPoint = (event: PointerEvent) =>
    mapRef.current && getPointAt(event, mapRef.current.getBoundingClientRect());

  const isDragging = ({ pointerId }: PointerEvent) =>
    dragRef.current?.pointerId === pointerId;

  const release = (event: PointerEvent) => {
    if (!isDragging(event)) return;

    dragRef.current = null;
    onHoldChange(false);
  };

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const place = readPoint(event);

      if (!place || dragRef.current || event.button !== 0) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      dragRef.current = {
        pointerId: event.pointerId,
        offset: { x: point.x - place.x, y: point.y - place.y },
      };
      onHoldChange(true);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const place = readPoint(event);
      const drag = dragRef.current;

      if (!place || !drag || !isDragging(event)) return;

      onMove(stepPoint(place, drag.offset));
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      if (isDragging(event)) skipPressClick();

      release(event);
    },
    onPointerCancel: release,
    onLostPointerCapture: release,
  };
};
