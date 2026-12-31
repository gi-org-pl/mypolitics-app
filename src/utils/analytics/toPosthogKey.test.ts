import { describe, expect, it } from "vitest";

import { toPosthogKey } from "./toPosthogKey";

describe("toPosthogKey()", () => {
  describe("given the key of a project", () => {
    it.each(["phc_Test1", " phc_Test1 "])("reads %j", (value) => {
      expect(toPosthogKey(value)).toBe("phc_Test1");
    });
  });

  describe("given nothing or something else", () => {
    it.each([undefined, "", "  ", "phc_", "phc_a b", "phx_Secret", "GTM-ABC"])(
      "reads %j as no project",
      (value) => {
        expect(toPosthogKey(value)).toBeUndefined();
      },
    );
  });
});
