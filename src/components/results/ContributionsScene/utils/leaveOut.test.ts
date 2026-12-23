import { describe, expect, it } from "vitest";

import {
  RESULT_ARROWS,
  RESULT_CONTRIBUTIONS,
  RESULT_POSITION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";

import { leaveOut } from "./leaveOut";

const [FIRST, , SECOND] = RESULT_ARROWS;

describe("leaveOut", () => {
  describe("given nothing left out", () => {
    it("keeps the way and the result", () => {
      expect(leaveOut(RESULT_CONTRIBUTIONS, [])).toEqual({
        arrows: RESULT_ARROWS,
        position: RESULT_POSITION,
      });
    });
  });

  describe("given the first category left out", () => {
    it("starts the next one at the centre and moves the end by the same", () => {
      const { arrows, position } = leaveOut(RESULT_CONTRIBUTIONS, [
        FIRST.categoryId,
      ]);

      expect(arrows[1].from.x).toBeCloseTo(0);
      expect(arrows[1].from.y).toBeCloseTo(0);
      expect(position.x).toBeCloseTo(RESULT_POSITION.x - FIRST.to.x);
      expect(position.y).toBeCloseTo(RESULT_POSITION.y - FIRST.to.y);
    });
  });

  describe("given the last arrow left out", () => {
    it("leaves the ones before it in place", () => {
      const { arrows } = leaveOut(RESULT_CONTRIBUTIONS, [SECOND.categoryId]);

      expect(arrows.slice(0, 3)).toEqual(RESULT_ARROWS.slice(0, 3));
      expect(arrows[3].from.x).toBeCloseTo(SECOND.from.x);
    });
  });

  describe("given every category left out", () => {
    it("ends at the centre", () => {
      const { position } = leaveOut(
        RESULT_CONTRIBUTIONS,
        RESULT_ARROWS.map(({ categoryId }) => categoryId),
      );

      expect(position.x).toBeCloseTo(0);
      expect(position.y).toBeCloseTo(0);
    });
  });
});
