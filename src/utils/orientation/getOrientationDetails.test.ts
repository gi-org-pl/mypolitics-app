import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getOrientationDetails } from "./getOrientationDetails";

describe("getOrientationDetails()", () => {
  it("takes the name, the slogan and the full description", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "  Zielony \n postępowiec ", {
          slogan: "Przyroda  przede wszystkim",
          description: "Krótko.",
          fullDescription: " Długo.\nI szeroko. ",
        }),
      ),
    ).toEqual({
      name: "Zielony postępowiec",
      slogan: "Przyroda przede wszystkim",
      text: "Długo.\nI szeroko.",
      websiteUrl: undefined,
    });
  });

  it("falls back on the short description", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", { description: "Krótko." }),
      ),
    ).toEqual({
      name: "Liberał",
      slogan: undefined,
      text: "Krótko.",
      websiteUrl: undefined,
    });
  });

  it("is enough with a slogan alone", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Liberał", { slogan: "Wolność" }),
      ),
    ).toEqual({
      name: "Liberał",
      slogan: "Wolność",
      text: undefined,
      websiteUrl: undefined,
    });
  });

  it("passes the web address on", () => {
    expect(
      getOrientationDetails(
        createOrientation("a", "Zieloni", {
          description: "Partia.",
          websiteUrl: "https://partiazieloni.pl",
        }),
      )?.websiteUrl,
    ).toBe("https://partiazieloni.pl");
  });

  it.each([
    ["no orientation", undefined],
    ["no name", createOrientation("a", undefined, { description: "Opis" })],
    ["a blank name", createOrientation("a", "  ", { description: "Opis" })],
    ["nothing but a name", createOrientation("a", "Liberał")],
    [
      "blank texts",
      createOrientation("a", "Liberał", { slogan: " ", description: " " }),
    ],
  ])("is none for %s", (_, orientation) => {
    expect(getOrientationDetails(orientation)).toBeUndefined();
  });
});
