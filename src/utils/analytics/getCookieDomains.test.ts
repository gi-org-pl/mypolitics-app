import { describe, expect, it } from "vitest";

import { getCookieDomains } from "./getCookieDomains";

describe("getCookieDomains()", () => {
  describe("given a host under a domain", () => {
    it("lists the host and its parents of two labels or more", () => {
      expect(getCookieDomains("dev.mypolitics.pl")).toEqual([
        "dev.mypolitics.pl",
        "mypolitics.pl",
      ]);
    });
  });

  describe("given a host of one label", () => {
    it("lists nothing", () => {
      expect(getCookieDomains("localhost")).toEqual([]);
    });
  });
});
