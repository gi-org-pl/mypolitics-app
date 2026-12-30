import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getGroupShares } from "./getGroupShares";

const { people } = HOME_EDITOR_EXAMPLES.friends;

describe("getGroupShares()", () => {
  it("counts the people of every orientation, the largest group first, against the largest", () => {
    const beach = createOrientation("plaza");
    const mountains = createOrientation("gory");

    expect(getGroupShares([beach, mountains], people)).toEqual([
      { orientation: mountains, count: 4, share: 100 },
      { orientation: beach, count: 2, share: 50 },
    ]);
  });

  it("leaves out an orientation nobody has", () => {
    expect(getGroupShares([createOrientation("morze")], people)).toEqual([]);
  });
});
