import { describe, expect, it } from "vitest";

import { isHeroAddress } from "./isHeroAddress";

describe("isHeroAddress()", () => {
  it.each(["mypolitics", "MyPolitics", "MYPOLITICS"])(
    "is the standing address for %s",
    (slug) => {
      expect(isHeroAddress(slug)).toBe(true);
    },
  );

  it.each(["qt-2025", "mypolitics-2", "", undefined])(
    "is not the standing address for %s",
    (slug) => {
      expect(isHeroAddress(slug)).toBe(false);
    },
  );
});
