import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getOrientationOptions } from "./getOrientationOptions";

describe("getOrientationOptions()", () => {
  it("lists the orientations by name", () => {
    expect(
      getOrientationOptions(
        {
          orientations: [
            createOrientation("b", "Żółci"),
            createOrientation("a", "Zieloni"),
            createOrientation("c", "Ateiści"),
          ],
        },
        "pl",
      ).map(({ label }) => label),
    ).toEqual(["Ateiści", "Zieloni", "Żółci"]);
  });

  it("lists an orientation with no name by its identifier", () => {
    expect(
      getOrientationOptions({ orientations: [createOrientation("nameless")] }),
    ).toEqual([{ id: "nameless", label: "nameless" }]);
  });
});
