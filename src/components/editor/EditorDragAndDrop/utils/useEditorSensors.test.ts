import { KeyboardSensor, MouseSensor, TouchSensor } from "@dnd-kit/core";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getEditorKeyboardCoordinates } from "@/utils/editor-dnd/getEditorKeyboardCoordinates";

import { useEditorSensors } from "./useEditorSensors";

describe("useEditorSensors()", () => {
  describe("given the editor", () => {
    it("starts a drag by mouse after 4 px, by finger after a 200 ms press, and by keyboard - no pointer sensor to claim a finger", () => {
      const sensors = renderHook(useEditorSensors).result.current;

      expect(sensors.map(({ sensor }) => sensor)).toEqual([
        MouseSensor,
        TouchSensor,
        KeyboardSensor,
      ]);
      expect(sensors[0].options).toEqual({
        activationConstraint: { distance: 4 },
      });
      expect(sensors[1].options).toEqual({
        activationConstraint: { delay: 200, tolerance: 5 },
      });
      expect(sensors[2].options).toEqual({
        coordinateGetter: getEditorKeyboardCoordinates,
      });
    });
  });
});
