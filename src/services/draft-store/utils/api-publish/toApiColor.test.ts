import { describe, expect, it } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";

import { toApiColor } from "./toApiColor";

describe("toApiColor()", () => {
  describe("given a palette id", () => {
    it.each([3, "3", " 3 "])("gives the palette's colour for %j", (id) => {
      expect(toApiColor(id)).toBe(ORIENTATION_PALETTE[2]);
    });
  });

  describe("given a hex colour of 6 digits", () => {
    it("keeps it, in upper case", () => {
      expect(toApiColor("#4e8eac")).toBe("#4E8EAC");
    });
  });

  describe("given a hex colour of 3 digits", () => {
    it("writes it with 6", () => {
      expect(toApiColor("#fa0")).toBe("#FFAA00");
    });
  });

  describe("given white", () => {
    it("keeps it: the API takes it", () => {
      expect(toApiColor("#ffffff")).toBe("#FFFFFF");
    });
  });

  describe("given what the API cannot take as a colour", () => {
    it.each([
      "#4e8eac80",
      "rgb(1, 2, 3)",
      "red",
      "999",
      0,
      true,
      undefined,
      { pl: "#000000" },
    ])("gives nothing for %j", (color) => {
      expect(toApiColor(color)).toBeUndefined();
    });
  });
});
