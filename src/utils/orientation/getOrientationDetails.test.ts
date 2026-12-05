import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getOrientationDetails } from "./getOrientationDetails";

describe("getOrientationDetails()", () => {
  it("takes the name, the short description, and the long one to unfold", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "  Zielony \n postępowiec ", {
          description: " Krótko. ",
          fullDescription: " Długo.\nI szeroko. ",
        }),
      ),
    ).toEqual({
      name: "Zielony postępowiec",
      shortText: "Krótko.",
      longText: "Długo.\nI szeroko.",
    });
  });

  it("shows a single description with nothing to unfold, whichever it is", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", { description: "Krótko." }),
      ),
    ).toEqual({ name: "Liberał", shortText: "Krótko." });
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", { fullDescription: "Długo." }),
      ),
    ).toEqual({ name: "Liberał", shortText: "Długo." });
  });

  it("has nothing to unfold when the long description repeats the short one", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", {
          description: "To samo.",
          fullDescription: "To samo.",
        }),
      ),
    ).toEqual({ name: "Liberał", shortText: "To samo." });
  });

  it("has the name alone when there is no description", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", {
          description: " ",
          slogan: "Wolność",
        }),
      ),
    ).toEqual({ name: "Liberał" });
  });

  it.each([
    ["no orientation", undefined],
    ["no name", createOrientation("a", undefined, { description: "Opis" })],
    ["a blank name", createOrientation("a", "  ", { description: "Opis" })],
  ])("is none for %s", (_, orientation) => {
    expect(getOrientationDetails(orientation)).toBeUndefined();
  });
});
