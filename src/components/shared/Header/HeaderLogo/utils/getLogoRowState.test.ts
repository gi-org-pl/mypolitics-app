import { describe, expect, it } from "vitest";

import {
  LOGO_ANIMATION_MS,
  LOGO_BEATS,
  LOGO_ROW_DELAY_MS,
  LOGO_ROWS,
} from "../HeaderLogo.constants";
import { getLogoRowState } from "./getLogoRowState";

const [firstBeat, secondBeat, lastBeat] = LOGO_BEATS;

// The steepest an eased-in-out cubic gets is three times linear, halfway; on
// the shortest beat that is the most a share may change in a millisecond.
const MAX_SHARE_PER_MS =
  3 / Math.min(...LOGO_BEATS.map(({ durationMs }) => durationMs));

describe("getLogoRowState()", () => {
  describe("given the start of the animation", () => {
    it.each(LOGO_ROWS.map((row, index) => [index, row.gapAtRest]))(
      "has row %i at rest, in the blue family",
      (rowIndex, gapAtRest) => {
        expect(getLogoRowState(rowIndex, 0)).toEqual({
          gapStart: gapAtRest,
          quizShare: 0,
        });
      },
    );
  });

  describe("given the end of the animation", () => {
    it.each(LOGO_ROWS.map((row, index) => [index, row.gapAtRest]))(
      "has row %i back at rest, in the blue family",
      (rowIndex, gapAtRest) => {
        expect(getLogoRowState(rowIndex, LOGO_ANIMATION_MS)).toEqual({
          gapStart: gapAtRest,
          quizShare: 0,
        });
      },
    );
  });

  describe("given the end of the first beat", () => {
    it("has the gap at the beat's place, in the quiz family", () => {
      expect(
        getLogoRowState(0, firstBeat.startMs + firstBeat.durationMs),
      ).toEqual({ gapStart: firstBeat.gapByRow[0], quizShare: 1 });
    });
  });

  describe("given the middle of a beat", () => {
    it("has the colours halfway between the two families", () => {
      const middle = firstBeat.startMs + firstBeat.durationMs / 2;

      expect(getLogoRowState(0, middle).quizShare).toBeCloseTo(0.5);
    });

    it("has the gap halfway between the two places", () => {
      const middle = secondBeat.startMs + secondBeat.durationMs / 2;
      const from = firstBeat.gapByRow[1];
      const to = secondBeat.gapByRow[1];

      expect(
        getLogoRowState(1, middle + LOGO_ROW_DELAY_MS).gapStart,
      ).toBeCloseTo((from + to) / 2);
    });
  });

  describe("given a quarter of a beat", () => {
    it("has the colours on their way, eased as the gap is", () => {
      const quarter = lastBeat.startMs + lastBeat.durationMs / 4;
      const { gapStart, quizShare } = getLogoRowState(0, quarter);
      const from = secondBeat.gapByRow[0];
      const to = lastBeat.gapByRow[0];

      expect(quizShare).toBeGreaterThan(0.5);
      expect(quizShare).toBeLessThan(1);
      expect(1 - quizShare).toBeCloseTo((gapStart - from) / (to - from));
    });
  });

  describe("given any two moments a millisecond apart", () => {
    it.each(LOGO_ROWS.map((_, index) => index))(
      "changes the colours of row %i gradually, never in one step",
      (rowIndex) => {
        for (let elapsedMs = 1; elapsedMs <= LOGO_ANIMATION_MS; elapsedMs++) {
          const change = Math.abs(
            getLogoRowState(rowIndex, elapsedMs).quizShare -
              getLogoRowState(rowIndex, elapsedMs - 1).quizShare,
          );

          expect(change).toBeLessThanOrEqual(MAX_SHARE_PER_MS);
        }
      },
    );
  });

  describe("given a lower row", () => {
    it("plays the same beats a row delay later", () => {
      const moment = lastBeat.startMs + lastBeat.durationMs / 4;

      expect(getLogoRowState(2, moment + 2 * LOGO_ROW_DELAY_MS)).toEqual({
        ...getLogoRowState(0, moment),
        gapStart: expect.any(Number),
      });
      expect(getLogoRowState(2, moment).gapStart).toBe(secondBeat.gapByRow[2]);
    });
  });

  describe("given a time before the start", () => {
    it("has the row at rest", () => {
      expect(getLogoRowState(1, -100)).toEqual({
        gapStart: LOGO_ROWS[1].gapAtRest,
        quizShare: 0,
      });
    });
  });
});
