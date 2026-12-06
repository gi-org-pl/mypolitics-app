import { describe, expect, it } from "vitest";

import { isNameTaken } from "./isNameTaken";

describe("isNameTaken()", () => {
  describe("given a name another orientation has", () => {
    it("is taken, in any case and with spaces around it", () => {
      expect(isNameTaken(" rowerzysta ", ["Kierowca", "Rowerzysta"])).toBe(
        true,
      );
    });
  });

  describe("given a new name", () => {
    it("is not taken", () => {
      expect(isNameTaken("Piechur", ["Rowerzysta"])).toBe(false);
    });
  });

  describe("given an empty name", () => {
    it("is never taken", () => {
      expect(isNameTaken("  ", ["", "  "])).toBe(false);
    });
  });
});
