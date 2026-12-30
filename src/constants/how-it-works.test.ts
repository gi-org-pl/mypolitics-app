import { describe, expect, it } from "vitest";

import {
  EXAMPLE_HOLIDAY_ANSWERS,
  HOLIDAY_AXES,
  HOLIDAY_CHARACTERS,
  HOLIDAY_QUESTIONS,
  HOLIDAY_SCALE,
  HOLIDAY_SIDES,
} from "./how-it-works";
import { HOLIDAY_AVATARS } from "./how-it-works-avatars";

const SIDE_IDS = HOLIDAY_SIDES.map(({ id }) => id);

describe("the example quiz", () => {
  it("puts every side at one end of one axis", () => {
    expect(HOLIDAY_AXES.flatMap(({ start, end }) => [start, end])).toEqual(
      SIDE_IDS,
    );
  });

  it("asks every question between the two sides of its axis", () => {
    for (const { axisId, agree, disagree } of HOLIDAY_QUESTIONS) {
      const axis = HOLIDAY_AXES.find(({ id }) => id === axisId);

      expect([agree, disagree].sort()).toEqual([axis?.start, axis?.end].sort());
    }
  });

  it("has a character for every pair of sides, each once", () => {
    const [place, pace] = HOLIDAY_AXES;

    expect(HOLIDAY_CHARACTERS.map(({ sides }) => sides.join()).sort()).toEqual(
      [place.start, place.end]
        .flatMap((first) => [pace.start, pace.end].map((s) => `${first},${s}`))
        .sort(),
    );
  });

  it("draws everyone with an avatar of their own", () => {
    expect(Object.keys(HOLIDAY_AVATARS).sort()).toEqual(
      [...SIDE_IDS, ...HOLIDAY_CHARACTERS.map(({ id }) => id)].sort(),
    );
  });

  it("weighs the answers like a scale question of a quiz: 2, 1, 1, 2", () => {
    expect(HOLIDAY_SCALE.map(({ weight }) => weight)).toEqual([2, 1, 1, 2]);
  });

  it("has a sample answer to every question", () => {
    expect(Object.keys(EXAMPLE_HOLIDAY_ANSWERS)).toEqual(
      HOLIDAY_QUESTIONS.map(({ id }) => id),
    );
  });
});
