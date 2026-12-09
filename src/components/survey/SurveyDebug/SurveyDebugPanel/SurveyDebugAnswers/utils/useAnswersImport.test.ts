import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useAnswersImport } from "./useAnswersImport";

const renderImport = () => {
  const onLoad = vi.fn();
  const { result } = renderHook(() => useAnswersImport(onLoad));

  return { onLoad, result };
};

describe("useAnswersImport()", () => {
  describe("given a text with answers", () => {
    it("loads them", () => {
      const { onLoad, result } = renderImport();

      act(() => result.current.setText('[{"questionId": "q1"}]'));
      act(() => result.current.load());

      expect(onLoad).toHaveBeenCalledWith([{ questionId: "q1" }]);
      expect(result.current.isInvalid).toBe(false);
    });
  });

  describe("given a text with no answers", () => {
    it("loads nothing and marks the text until it changes", () => {
      const { onLoad, result } = renderImport();

      act(() => result.current.setText("not json"));
      act(() => result.current.load());

      expect(onLoad).not.toHaveBeenCalled();
      expect(result.current.isInvalid).toBe(true);

      act(() => result.current.setText("not json either"));

      expect(result.current.isInvalid).toBe(false);
    });
  });
});
