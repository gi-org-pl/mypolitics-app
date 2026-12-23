import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MODULE_SCENES } from "../ModuleInfoDialog.constants";
import { useModuleScene } from "./useModuleScene";

vi.mock("../ModuleInfoDialog.constants", () => ({
  MODULE_SCENES: { nolan_chart: () => null },
}));

describe("useModuleScene", () => {
  describe("given a type with a scene", () => {
    it("is that scene, until it fails", () => {
      const { result } = renderHook(() => useModuleScene("nolan_chart"));

      expect(result.current.Scene).toBe(MODULE_SCENES.nolan_chart);
      act(() => result.current.markFailed());
      expect(result.current.Scene).toBeUndefined();
    });
  });

  describe("given a type without one", () => {
    it("is nothing", () => {
      const { result } = renderHook(() => useModuleScene("traits"));

      expect(result.current.Scene).toBeUndefined();
    });
  });
});
