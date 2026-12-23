import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { PointThrow } from "./PointThrow";
import { FLIGHT_GAP_MS, FLIGHT_MS } from "./PointThrow.constants";
import type { Toss } from "./PointThrow.types";

const TOSS: Toss = {
  id: 1,
  from: document.createElement("i"),
  to: document.createElement("i"),
  count: 2,
  color: "#2f9e44",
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
    it("throws each of them in its colour, one after the other", () => {
      stubReducedMotion(false);
      render(<PointThrow toss={TOSS} />);

      const layer = screen.getByTestId("point-throw");

      expect(layer.children).toHaveLength(2);
      expect(layer).toHaveAttribute("aria-hidden", "true");
      expect(layer.firstChild).toHaveStyle({ "--point-color": "#2f9e44" });
      expect(animate.mock.calls.map(([, options]) => options)).toEqual([
        expect.objectContaining({ duration: FLIGHT_MS, delay: 0 }),
        expect.objectContaining({ delay: FLIGHT_GAP_MS }),
      ]);
    });

    it("throws them in grey without a colour", () => {
      stubReducedMotion(false);
      render(<PointThrow toss={{ ...TOSS, color: undefined }} />);

      expect(screen.getByTestId("point-throw").firstChild).toHaveClass(
        "bg-gi-dark-gray",
      );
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
