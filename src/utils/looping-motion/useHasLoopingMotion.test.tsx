import { renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { useHasLoopingMotion } from "./useHasLoopingMotion";
import { useLoopingMotion } from "./useLoopingMotion";

const Probe = () => String(useHasLoopingMotion());

describe("useHasLoopingMotion()", () => {
  describe("given nothing on the page moves by itself", () => {
    it("is false", () => {
      expect(renderHook(() => useHasLoopingMotion()).result.current).toBe(
        false,
      );
    });
  });

  describe("while something moves by itself", () => {
    it("is true until it leaves", () => {
      const { result } = renderHook(() => useHasLoopingMotion());
      const place = renderHook(() => useLoopingMotion(true));

      expect(result.current).toBe(true);

      place.unmount();
      expect(result.current).toBe(false);
    });
  });

  describe("given the prerender", () => {
    it("is false", () => {
      expect(renderToString(<Probe />)).toBe("false");
    });
  });
});
