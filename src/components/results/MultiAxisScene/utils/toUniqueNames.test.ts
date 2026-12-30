import { describe, expect, it } from "vitest";

import { toUniqueNames } from "./toUniqueNames";

describe("toUniqueNames()", () => {
  describe("given names that differ", () => {
    it("keeps the short ones", () => {
      expect(
        toUniqueNames([
          { name: "Parki", fullName: "Zieleń: Parki" },
          { name: "Autobus", fullName: "Transport: Autobus" },
        ]),
      ).toEqual(["Parki", "Autobus"]);
    });
  });

  describe("given a name that repeats", () => {
    it("uses the full ones", () => {
      expect(
        toUniqueNames([
          { name: "Parki", fullName: "Centrum: Parki" },
          { name: "Parki", fullName: "Osiedla: Parki" },
        ]),
      ).toEqual(["Centrum: Parki", "Osiedla: Parki"]);
    });
  });

  describe("given full names that repeat too", () => {
    it("numbers them, past a number that is already a name", () => {
      expect(
        toUniqueNames([
          { name: "Parki", fullName: "Parki" },
          { name: "Parki (2)", fullName: "Parki (2)" },
          { name: "Parki", fullName: "Parki" },
          { name: "Parki", fullName: "Parki" },
        ]),
      ).toEqual(["Parki", "Parki (2)", "Parki (3)", "Parki (4)"]);
    });
  });
});
