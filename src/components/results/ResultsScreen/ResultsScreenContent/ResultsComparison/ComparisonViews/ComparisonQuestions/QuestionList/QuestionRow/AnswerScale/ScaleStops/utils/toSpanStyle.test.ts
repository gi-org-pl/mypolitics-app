import { describe, expect, it } from "vitest";

import { toSpanStyle } from "./toSpanStyle";

describe("toSpanStyle()", () => {
  describe("given two stops", () => {
    it("spans the line from the middle of one to the middle of the other", () => {
      expect(toSpanStyle({ from: 1, to: 3 })).toEqual({
        left: "37.5%",
        width: "50%",
      });
    });
  });

  describe("given one stop", () => {
    it("spans nothing", () => {
      expect(toSpanStyle({ from: 0, to: 0 })).toEqual({
        left: "12.5%",
        width: "0%",
      });
    });
  });
});
