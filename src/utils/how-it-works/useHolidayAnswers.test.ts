import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EXAMPLE_HOLIDAY_ANSWERS } from "@/constants/how-it-works";

import { useHolidayAnswers } from "./useHolidayAnswers";

describe("useHolidayAnswers()", () => {
  describe("given a reader who has answered nothing", () => {
    it("shows the sample answers", () => {
      const { result } = renderHook(useHolidayAnswers);

      expect(result.current).toMatchObject({
        own: {},
        shown: EXAMPLE_HOLIDAY_ANSWERS,
        isOwn: false,
      });
    });

    it("changes a sample answer without taking it for the reader's own", () => {
      const { result } = renderHook(useHolidayAnswers);

      act(() => result.current.change("trail", "disagree"));

      expect(result.current.isOwn).toBe(false);
      expect(result.current.own).toEqual({});
      expect(result.current.shown).toEqual({
        ...EXAMPLE_HOLIDAY_ANSWERS,
        trail: "disagree",
      });
    });
  });

  describe("when the reader answers", () => {
    it("shows only the reader's answers, skipped ones too", () => {
      const { result } = renderHook(useHolidayAnswers);

      act(() => result.current.answer("trail", null));
      act(() => result.current.answer("plan", "agree"));
      act(() => result.current.change("plan", "disagree"));

      expect(result.current.isOwn).toBe(true);
      expect(result.current.shown).toEqual({ trail: null, plan: "disagree" });
      expect(result.current.own).toEqual(result.current.shown);
    });

    it("goes back to the sample answers on a restart", () => {
      const { result } = renderHook(useHolidayAnswers);

      act(() => result.current.answer("trail", "agree"));
      act(() => result.current.restart());

      expect(result.current.isOwn).toBe(false);
      expect(result.current.shown).toEqual(EXAMPLE_HOLIDAY_ANSWERS);
    });
  });
});
