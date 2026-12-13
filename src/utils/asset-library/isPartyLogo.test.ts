import { describe, expect, it } from "vitest";

import { isPartyLogo } from "./isPartyLogo";

describe("isPartyLogo()", () => {
  it("is true for a party logo of the asset library", () => {
    expect(
      isPartyLogo(
        "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg",
      ),
    ).toBe(true);
  });

  it.each([
    "https://assets.mypolitics.pl/assets/library/person-adam-dziedzic.d87e5e4d.webp",
    "https://files.mypolitics.pl/icons/ko.png",
    "",
    undefined,
  ])("is false for %s", (address) => {
    expect(isPartyLogo(address)).toBe(false);
  });
});
