import { describe, expect, it } from "vitest";

import { getCardFileName } from "./getCardFileName";

describe("getCardFileName()", () => {
  it.each([
    [
      { slugs: ["wyborczy-2023", "wyborczy"], name: "Test" },
      "mypolitics-wyborczy-2023.png",
    ],
    [{ name: "Test poglądów" }, "mypolitics-test-pogladow.png"],
    [{ slugs: ["mypolitics"], name: "Quiz" }, "mypolitics.png"],
    [{}, "mypolitics.png"],
  ])("names the picture of %j %s", (survey, fileName) => {
    expect(getCardFileName(survey)).toBe(fileName);
  });
});
