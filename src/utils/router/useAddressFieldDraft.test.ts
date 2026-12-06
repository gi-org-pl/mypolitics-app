import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useAddressFieldDraft } from "./useAddressFieldDraft";

const render = (value = "") => {
  const onChange = vi.fn();
  const hook = renderHook(
    ({ address }) => useAddressFieldDraft(address, onChange),
    { initialProps: { address: value } },
  );

  return { ...hook, onChange };
};

describe("useAddressFieldDraft()", () => {
  describe("given a value in the address", () => {
    it("shows it", () => {
      const { result } = render("lata");

      expect(result.current.draft).toBe("lata");
    });
  });

  describe("when text is typed faster than the address follows", () => {
    it("shows every letter at once and passes each change on", () => {
      const { result, onChange } = render();

      act(() => result.current.change("k"));
      act(() => result.current.change("ko"));

      expect(result.current.draft).toBe("ko");
      expect(onChange.mock.calls).toEqual([["k"], ["ko"]]);
    });

    it("keeps the draft while the address catches up with the earlier letters", () => {
      const { result, rerender } = render();

      act(() => result.current.change("k"));
      act(() => result.current.change("ko"));
      rerender({ address: "k" });

      expect(result.current.draft).toBe("ko");

      rerender({ address: "ko" });

      expect(result.current.draft).toBe("ko");
    });

    it("keeps a space typed between two words", () => {
      const { result, rerender } = render();

      act(() => result.current.change("kompas "));
      rerender({ address: "kompas " });
      act(() => result.current.change("kompas g"));

      expect(result.current.draft).toBe("kompas g");
    });
  });

  describe("when the address changes on its own", () => {
    it("shows the new value", () => {
      const { result, rerender } = render();

      act(() => result.current.change("kompas"));
      rerender({ address: "kompas" });
      rerender({ address: "" });

      expect(result.current.draft).toBe("");
    });

    it("shows it even while changes of the field are still on their way", () => {
      const { result, rerender } = render();

      act(() => result.current.change("lata"));
      rerender({ address: "lata 90" });

      expect(result.current.draft).toBe("lata 90");
    });
  });
});
