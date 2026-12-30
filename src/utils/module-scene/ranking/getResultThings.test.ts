import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getResultThings } from "./getResultThings";

describe("getResultThings()", () => {
  it("returns each result with its picture, by the name the scene uses", () => {
    const orientation = {
      ...createOrientation("lew", ""),
      color: "#2f9e44",
      imageUrl: "lew.svg",
    };

    expect(
      getResultThings([
        { orientation, name: "Wynik", value: 40, place: 1, isTied: false },
      ]),
    ).toEqual([
      { id: "lew", name: "Wynik", color: "#2f9e44", imageUrl: "lew.svg" },
    ]);
  });
});
