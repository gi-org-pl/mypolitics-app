import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useLogoPlayId } from "./useLogoPlayId";

type Props = { visitId?: string };

const renderPlay = (visitId?: string) =>
  renderHook(({ visitId: id }: Props) => useLogoPlayId(id), {
    initialProps: { visitId } as Props,
  });

describe("useLogoPlayId()", () => {
  describe("given the first visit of a view", () => {
    it("plays for that visit", () => {
      const { result } = renderPlay("home");

      expect(result.current.playId).toBe("home");
    });
  });

  describe("given a view that is not a first visit", () => {
    it("hands nothing to play", () => {
      const { result } = renderPlay();

      expect(result.current.playId).toBeUndefined();
    });
  });

  describe("when the logo is entered or focused", () => {
    it("hands a new id every time, so the logo plays once per entry", () => {
      const { result } = renderPlay("home");

      act(() => result.current.replay());
      const first = result.current.playId;

      act(() => result.current.replay());
      const second = result.current.playId;

      expect(first).not.toBe("home");
      expect(second).not.toBe(first);
    });
  });

  describe("given a later view that is not a first visit", () => {
    it("hands no new id, so the logo does not play again", () => {
      const { result, rerender } = renderPlay("home");

      act(() => result.current.replay());
      const replayed = result.current.playId;

      rerender({ visitId: undefined });

      expect(result.current.playId).toBe(replayed);
    });
  });

  describe("given the first visit of another view after a replay", () => {
    it("plays for that visit", () => {
      const { result, rerender } = renderPlay("home");

      act(() => result.current.replay());
      rerender({ visitId: "terms" });

      expect(result.current.playId).toBe("terms");
    });
  });

  it("keeps the same replay function between renders", () => {
    const { result, rerender } = renderPlay("home");
    const { replay } = result.current;

    rerender({ visitId: "terms" });

    expect(result.current.replay).toBe(replay);
  });
});
