import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POINT_FLIGHT_DURATION_MS } from "@/constants/motion";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { PointThrow } from "./PointThrow";
import { FLIGHT_GAP_MS } from "./PointThrow.constants";
import type { Toss } from "./PointThrow.types";

const TOSS: Toss = {
  id: 1,
  from: document.createElement("i"),
  count: 2,
  targets: [{ to: document.createElement("i"), color: "#2f9e44" }],
};

describe("<PointThrow />", () => {
  const animate = vi.fn();

  beforeEach(() => {
    animate.mockClear();
    Object.defineProperty(Element.prototype, "animate", {
      configurable: true,
      value: animate,
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, "animate");
    vi.unstubAllGlobals();
  });

  describe("given nothing was thrown", () => {
    it("draws no point", () => {
      render(<PointThrow toss={null} />);

      expect(screen.getByTestId("point-throw")).toBeEmptyDOMElement();
      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("given an answer that gave points", () => {
    it("throws each of them, one after the other", () => {
      stubReducedMotion(false);
      render(<PointThrow toss={TOSS} />);

      const layer = screen.getByTestId("point-throw");

      expect(layer.children).toHaveLength(2);
      expect(layer).toHaveAttribute("aria-hidden", "true");
      expect(animate.mock.calls.map(([, options]) => options)).toEqual([
        expect.objectContaining({
          duration: POINT_FLIGHT_DURATION_MS,
          delay: 0,
        }),
        expect.objectContaining({ delay: FLIGHT_GAP_MS }),
      ]);
    });
  });

  describe("given an answer that counts for several", () => {
    it("throws its points to each of them", () => {
      stubReducedMotion(false);
      render(
        <PointThrow
          toss={{ ...TOSS, targets: [...TOSS.targets, ...TOSS.targets] }}
        />,
      );

      expect(animate).toHaveBeenCalledTimes(4);
    });
  });

  describe("given reduced motion", () => {
    it("throws nothing", () => {
      stubReducedMotion(true);
      render(<PointThrow toss={TOSS} />);

      expect(animate).not.toHaveBeenCalled();
    });
  });
});
