import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  SCENE_COMPASS,
  SCENE_TRAITS,
} from "@/utils/module-scene/sceneModules.fixtures";

import { MODULE_SCENES } from "../ModuleInfoDialog.constants";
import { useModuleScene } from "./useModuleScene";

vi.mock("../ModuleInfoDialog.constants", () => ({
  MODULE_SCENES: { nolan_chart: () => null },
}));

describe("useModuleScene", () => {
  describe("given a type with a scene", () => {
    it("is that scene, until it fails", () => {
      const { result } = renderHook(() => useModuleScene(SCENE_COMPASS));

      expect(result.current.Scene).toBe(MODULE_SCENES.nolan_chart);
      act(() => result.current.markFailed());
      expect(result.current.Scene).toBeUndefined();
    });
  });

  describe("given a module without values to play with", () => {
    it("is nothing", () => {
      const { horizontal } = SCENE_COMPASS;
      const module = {
        ...SCENE_COMPASS,
        horizontal: {
          ...horizontal,
          start: { ...horizontal.start, value: undefined },
        },
      };
      const { result } = renderHook(() => useModuleScene(module));

      expect(result.current.Scene).toBeUndefined();
    });
  });

  describe("given a type without one", () => {
    it("is nothing", () => {
      const { result } = renderHook(() => useModuleScene(SCENE_TRAITS));

      expect(result.current.Scene).toBeUndefined();
    });
  });
});
