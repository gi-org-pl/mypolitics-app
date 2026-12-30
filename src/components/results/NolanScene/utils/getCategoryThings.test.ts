import { describe, expect, it } from "vitest";

import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";

import { getCategoryThings } from "./getCategoryThings";

describe("getCategoryThings()", () => {
  const things = getCategoryThings(RESULT_ARROWS);

  it("numbers a category as its arrow on the map", () => {
    expect(things[0]).toMatchObject({
      name: "Światopogląd",
      number: 1,
      color: RESULT_ARROWS[0].color,
      isMissing: false,
    });
  });

  it("gives no number to a category that hardly moved the point", () => {
    expect(things[1]).toMatchObject({
      name: "Ustrój",
      number: undefined,
      hasPicture: false,
      isMissing: true,
    });
  });

  it("leaves out a category with no question for the compass", () => {
    expect(things.map(({ name }) => name)).not.toContain("Ekologia");
  });
});
