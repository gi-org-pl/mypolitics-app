import { act, renderHook } from "@testing-library/react";
import { type ReactNode, useMemo, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  MOTION_AMBIENT_DURATION_MS,
  MOTION_DURATION_MS,
} from "@/constants/motion";
import { getPaceStyle } from "@/utils/module-scene/getPaceStyle";
import { SceneContext } from "@/utils/module-scene/sceneContext";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useScenePoint } from "./useScenePoint";

const OWN = { x: 0.4, y: -0.2 };

const Dialog = ({ children }: { children: ReactNode }) => {
  const [value, change] = useState<unknown>();

  return (
    <SceneContext value={useMemo(() => ({ value, change }), [value])}>
      {children}
    </SceneContext>
  );
};

const renderPoint = (own?: typeof OWN) =>
  renderHook(() => useScenePoint(own), { wrapper: Dialog }).result;

describe("useScenePoint", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given nothing was moved", () => {
    it("stands at the result, reached at a slow pace", () => {
      expect(renderPoint(OWN).current).toMatchObject({
        point: OWN,
        isMoved: false,
        isAtOwn: true,
        paceStyle: getPaceStyle(MOTION_AMBIENT_DURATION_MS),
      });
    });

    it("stands in the middle without a result", () => {
      expect(renderPoint().current.point).toEqual({ x: 0, y: 0 });
    });
  });

  describe("when the point is moved", () => {
    it("stands where it was put, at the pace of a press", () => {
      const result = renderPoint(OWN);

      act(() => result.current.move({ x: 1, y: 1 }));

      expect(result.current).toMatchObject({
        point: { x: 1, y: 1 },
        isMoved: true,
        isAtOwn: false,
        paceStyle: getPaceStyle(MOTION_DURATION_MS),
      });
    });

    it("follows a finger at once", () => {
      const result = renderPoint(OWN);

      act(() => result.current.setIsHeld(true));

      expect(result.current.paceStyle).toEqual(getPaceStyle(0));
    });
  });
});
