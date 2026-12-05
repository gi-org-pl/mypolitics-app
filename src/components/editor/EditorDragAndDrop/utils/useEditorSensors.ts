import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { getEditorKeyboardCoordinates } from "@/utils/editor-dnd/getEditorKeyboardCoordinates";

// How a drag starts: a mouse or pen after 4 px of movement, so a click stays
// a click; a finger after a 200 ms press, so a swipe still scrolls; the
// keyboard with Space or Enter on a grip, arrows to move - a list item to
// its next place, a pill from slot to slot.
export const useEditorSensors = () =>
  useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: getEditorKeyboardCoordinates,
    }),
  );
