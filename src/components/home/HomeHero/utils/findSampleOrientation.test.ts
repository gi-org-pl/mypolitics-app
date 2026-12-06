import { describe, expect, it } from "vitest";

import { findSampleOrientation } from "./findSampleOrientation";

const ORIENTATIONS = [
  { name: "Międzynarodowa socjalistka", imageUrl: "/a.png" },
  { name: "Zielony postępowiec", imageUrl: "/b.png" },
];

describe("findSampleOrientation()", () => {
  describe("given a name the quiz has", () => {
    it("returns that orientation", () => {
      expect(findSampleOrientation(ORIENTATIONS, "Zielony postępowiec")).toBe(
        ORIENTATIONS[1],
      );
    });
  });

  describe("given a name the quiz does not have", () => {
    it("returns the first orientation", () => {
      expect(findSampleOrientation(ORIENTATIONS, "Nikt")).toBe(ORIENTATIONS[0]);
    });
  });

  describe("given a quiz without orientations", () => {
    it("returns nothing", () => {
      expect(findSampleOrientation([], "Zielony postępowiec")).toBeUndefined();
    });
  });
});
