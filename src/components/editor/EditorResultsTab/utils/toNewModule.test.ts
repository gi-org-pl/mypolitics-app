import { describe, expect, it } from "vitest";

import { toNewModule } from "./toNewModule";

describe("toNewModule()", () => {
  describe("given a module type", () => {
    it("starts in the default column pointing at nothing and with no values", () => {
      const module = toNewModule("traits");

      expect(module).toEqual({
        id: expect.any(String),
        type: "traits",
        column: "start",
        orientationIds: [],
        axisIds: [],
        values: [],
      });
    });

    it("gives every module its own id", () => {
      expect(toNewModule("header").id).not.toBe(toNewModule("header").id);
    });
  });
});
