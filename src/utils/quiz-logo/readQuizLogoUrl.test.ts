import { describe, expect, it } from "vitest";

import { readQuizLogoUrl } from "./readQuizLogoUrl";

describe("readQuizLogoUrl()", () => {
  it("reads an SVG of the app's own image host as it is", () => {
    expect(
      readQuizLogoUrl(
        "https://assets.mypolitics.pl/assets/library/a.12345678.svg",
      ),
    ).toBe("https://assets.mypolitics.pl/assets/library/a.12345678.svg");
  });

  it("moves an SVG of a store of the old site to the app's own image host", () => {
    expect(
      readQuizLogoUrl(
        "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/v2/prezydencki2025.svg?1",
      ),
    ).toBe(
      "https://files.mypolitics.pl/frontend/public/v2/prezydencki2025.svg",
    );
  });

  it.each([
    undefined,
    "",
    "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/v2/mypolitics.png",
  ])("reads no logo from %j", (address) => {
    expect(readQuizLogoUrl(address)).toBeUndefined();
  });
});
