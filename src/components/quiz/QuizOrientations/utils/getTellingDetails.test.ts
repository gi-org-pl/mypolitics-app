import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getTellingDetails } from "./getTellingDetails";

describe("getTellingDetails()", () => {
  it("gives the name and the descriptions of an orientation", () => {
    expect(
      getTellingDetails(
        createOrientation("a", "Realista", {
          description: "Liczy się skutek.",
          fullDescription: "Liczy się skutek, a nie zamiar.",
        }),
      ),
    ).toEqual({
      name: "Realista",
      shortText: "Liczy się skutek.",
      longText: "Liczy się skutek, a nie zamiar.",
    });
  });

  it.each([
    ["no orientation", undefined],
    ["no description", createOrientation("a", "Realista")],
    [
      "a description that repeats the name",
      createOrientation("a", "Realista", { description: " Realista " }),
    ],
    [
      "no name",
      createOrientation("a", undefined, { description: "Liczy się skutek." }),
    ],
  ])("gives nothing for %s", (_, orientation) => {
    expect(getTellingDetails(orientation)).toBeUndefined();
  });
});
