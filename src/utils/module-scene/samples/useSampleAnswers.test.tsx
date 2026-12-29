import { act, renderHook } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { describe, expect, it } from "vitest";

import { SceneContext } from "@/utils/module-scene/sceneContext";
import { useSampleAnswers } from "./useSampleAnswers";

const Dialog = ({ children }: { children: ReactNode }) => {
  const [value, change] = useState<unknown>();

  return <SceneContext value={{ value, change }}>{children}</SceneContext>;
};

describe("useSampleAnswers", () => {
  describe("when statements are answered", () => {
    it("keeps the answers in order and throws the points of the last", () => {
      const from = document.createElement("i");
      const targets = [{ to: document.createElement("i"), color: "#123456" }];
      const { result } = renderHook(() => useSampleAnswers(), {
        wrapper: Dialog,
      });

      expect(result.current.answers).toEqual([]);
      expect(result.current.toss).toBeNull();

      act(() => result.current.addAnswer(3, from, targets));
      act(() => result.current.addAnswer(0, from, targets));

      expect(result.current.answers).toEqual([3, 0]);
      expect(result.current.toss).toEqual({ id: 1, from, count: 2, targets });
    });
  });
});
