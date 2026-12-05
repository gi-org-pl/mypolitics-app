import { describe, expect, it } from "vitest";

import { toOrigin } from "./toOrigin";

describe("toOrigin()", () => {
  describe("given a web address", () => {
    it.each([
      ["https://dev.mypolitics.pl", "https://dev.mypolitics.pl"],
      ["https://dev.mypolitics.pl/", "https://dev.mypolitics.pl"],
      [" https://mypolitics.pl/quizzes?a=1 ", "https://mypolitics.pl"],
      ["http://localhost:4174", "http://localhost:4174"],
    ])("gives the origin of %j", (address, origin) => {
      expect(toOrigin(address)).toBe(origin);
    });
  });

  describe("given no web address", () => {
    it.each([
      undefined,
      null,
      "",
      "  ",
      "mypolitics.pl",
      "ftp://mypolitics.pl",
    ])("gives nothing for %j", (address) => {
      expect(toOrigin(address)).toBeUndefined();
    });
  });
});
