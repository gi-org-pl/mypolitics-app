import { describe, expect, it } from "vitest";

import { popOut } from "./popOut";

describe("popOut()", () => {
  describe("given an element 120 px down its list", () => {
    it("takes it out of the flow at that place, as wide as it was, and lets clicks pass", () => {
      const element = document.createElement("li");

      Object.defineProperties(element, {
        offsetTop: { value: 120 },
        offsetLeft: { value: 16 },
        offsetWidth: { value: 300 },
      });

      popOut(element);

      expect(element.style).toMatchObject({
        position: "absolute",
        top: "120px",
        left: "16px",
        width: "300px",
        pointerEvents: "none",
      });
    });
  });
});
