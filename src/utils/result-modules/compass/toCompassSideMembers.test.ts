import { describe, expect, it } from "vitest";

import {
  moduleQuiz,
  moduleQuizContext,
} from "@/utils/result-modules/resolveResult.fixtures";

import { toCompassSideMembers } from "./toCompassSideMembers";

describe("toCompassSideMembers()", () => {
  describe("given a side with one orientation", () => {
    it("lists it with its own score and the whole value of the side as its pull", () => {
      expect(toCompassSideMembers(["left"], moduleQuizContext)).toEqual([
        {
          orientation: expect.objectContaining({ id: "left" }),
          value: 100,
          pull: 100,
        },
      ]);
    });
  });

  describe("given a side with several orientations", () => {
    it("lists each in the order given, its pull its points over the side's maximum", () => {
      // right 0 of 3 and green 1 of 1: the side is 1 of 4.
      expect(
        toCompassSideMembers(["right", "green"], moduleQuizContext),
      ).toEqual([
        {
          orientation: expect.objectContaining({ id: "right" }),
          value: 0,
          pull: 0,
        },
        {
          orientation: expect.objectContaining({ id: "green" }),
          value: 100,
          pull: 25,
        },
      ]);
    });

    it("counts a hidden orientation in the side's maximum and does not list it", () => {
      // secret 0 of 1, left 3 of 3 and green 1 of 1: the side is 4 of 5.
      const members = toCompassSideMembers(
        ["secret", "left", "green"],
        moduleQuizContext,
      );

      expect(members.map(({ orientation }) => orientation.id)).toEqual([
        "left",
        "green",
      ]);
      expect(members.map(({ pull }) => pull)).toEqual([60, 20]);
    });
  });

  describe("given an orientation with no score", () => {
    it("lists it with no score of its own and no pull", () => {
      expect(
        toCompassSideMembers(["green", "party-green"], moduleQuizContext)[1],
      ).toEqual({
        orientation: expect.objectContaining({ id: "party-green" }),
        pull: 0,
      });
    });
  });

  describe("given a result with no scores", () => {
    it("lists the orientations with neither a score nor a pull", () => {
      expect(
        toCompassSideMembers(["left", "green"], {
          survey: moduleQuiz,
          result: { scores: {}, answers: [] },
        }),
      ).toEqual([
        { orientation: expect.objectContaining({ id: "left" }) },
        { orientation: expect.objectContaining({ id: "green" }) },
      ]);
    });
  });

  describe("given an orientation whose name has two forms", () => {
    it("lists the form of the declared gender", () => {
      expect(
        toCompassSideMembers(["socialist"], {
          ...moduleQuizContext,
          gender: "female",
        })[0].orientation.name,
      ).toBe("Socjalistka");
    });
  });
});
