import { describe, expect, it } from "vitest";

import { getFnv1aHash } from "./getFnv1aHash";

describe("getFnv1aHash()", () => {
  describe("given the reference texts of FNV-1a", () => {
    it("returns their published 32-bit hashes", () => {
      expect(getFnv1aHash("")).toBe(0x81_1c_9d_c5);
      expect(getFnv1aHash("a")).toBe(0xe4_0c_29_2c);
      expect(getFnv1aHash("foobar")).toBe(0xbf_9c_f9_68);
    });
  });

  describe("given any text", () => {
    it("returns an unsigned 32-bit integer", () => {
      for (const text of [
        "mypolitics",
        "Ąę",
        "prezydencki2025:waves:1440x520",
      ]) {
        const hash = getFnv1aHash(text);

        expect(Number.isInteger(hash)).toBe(true);
        expect(hash).toBeGreaterThanOrEqual(0);
        expect(hash).toBeLessThan(2 ** 32);
      }
    });

    it("returns the same number for the same text and another for another", () => {
      expect(getFnv1aHash("mypolitics")).toBe(getFnv1aHash("mypolitics"));
      expect(getFnv1aHash("mypolitics")).not.toBe(getFnv1aHash("myPolitics"));
    });
  });
});
