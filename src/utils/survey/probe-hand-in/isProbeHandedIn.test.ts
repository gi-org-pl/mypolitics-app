import { afterEach, describe, expect, it } from "vitest";

import { isProbeHandedIn } from "./isProbeHandedIn";
import { rememberHandedInProbe } from "./rememberHandedInProbe";

describe("isProbeHandedIn()", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given a browser that handed nothing in", () => {
    it("has not", () => {
      expect(isProbeHandedIn("probe")).toBe(false);
    });
  });

  describe("given a browser that handed a survey in", () => {
    it("has handed in that one and no other", () => {
      rememberHandedInProbe("probe");

      expect(isProbeHandedIn("probe")).toBe(true);
      expect(isProbeHandedIn("next-probe")).toBe(false);
    });
  });
});
