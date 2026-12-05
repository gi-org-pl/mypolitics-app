import {
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { getEditorKeyboardCoordinates } from "@/utils/editor-dnd/getEditorKeyboardCoordinates";

// How a drag starts: a mouse after 4 px of movement, so a click stays a
// click (the mouse sensor, not the pointer one, which would claim a finger
// too); a finger after a 200 ms press, so a swipe still scrolls; the
// keyboard with Space or Enter on a pill or a grip, arrows to move - a list item to
// its next place, a pill from slot to slot.
export const useEditorSensors = () =>
  useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: getEditorKeyboardCoordinates,
    }),
  );
