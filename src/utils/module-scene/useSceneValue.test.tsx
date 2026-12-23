import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { type Scene, SceneContext } from "./sceneContext";
import { useSceneValue } from "./useSceneValue";

const renderIn = (scene: Scene | null) =>
  renderHook(() => useSceneValue(7), {
    wrapper: ({ children }) => (
      <SceneContext value={scene}>{children}</SceneContext>
    ),
  }).result.current;

describe("useSceneValue", () => {
  describe("given a scene in which nothing was changed", () => {
    it("is the untouched value", () => {
      expect(renderIn({ value: undefined, change: vi.fn() })[0]).toBe(7);
    });
  });

  describe("given a changed value", () => {
    it("is that value, a falsy one too", () => {
      expect(renderIn({ value: 0, change: vi.fn() })[0]).toBe(0);
    });
  });

  describe("when the value is changed", () => {
    it("tells the dialog", () => {
      const change = vi.fn();

      renderIn({ value: undefined, change })[1](9);

      expect(change).toHaveBeenCalledWith(9);
    });
  });

  describe("given no dialog around the scene", () => {
    it("is the untouched value, and changing it does nothing", () => {
      const [value, change] = renderIn(null);

      expect(value).toBe(7);
      expect(() => change(9)).not.toThrow();
    });
  });
});
