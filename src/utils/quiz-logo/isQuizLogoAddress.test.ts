import { describe, expect, it } from "vitest";

import { isQuizLogoAddress } from "./isQuizLogoAddress";

describe("isQuizLogoAddress()", () => {
  it.each([
    "https://assets.mypolitics.pl/assets/library/other-wyborczy-2023-logo.5373ee58.svg",
    "https://files.mypolitics.pl/frontend/public/v2/prezydencki2025.svg",
    "  https://example.test/Logo.SVG  ",
    "https://example.test/logo.svg?v=2#top",
  ])("takes %s", (address) => {
    expect(isQuizLogoAddress(address)).toBe(true);
  });

  it.each([
    "https://files.mypolitics.pl/frontend/public/v2/mypolitics.png",
    "https://example.test/svg",
    "https://example.test/logo.svg/preview.png",
    "https://example.test/logo.png?format=.svg",
    "/logo.svg",
    "not an address",
    "",
  ])("refuses %j", (address) => {
    expect(isQuizLogoAddress(address)).toBe(false);
  });
});
