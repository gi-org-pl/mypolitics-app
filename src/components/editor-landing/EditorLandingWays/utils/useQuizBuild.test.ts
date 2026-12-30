import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { BUILD_STEP_MS } from "../EditorLandingWays.constants";
import { useQuizBuild } from "./useQuizBuild";

const { draft } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead;

const renderBuild = () => renderHook(() => useQuizBuild(draft)).result;

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useQuizBuild()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given nothing done yet", () => {
    it("is the AI way with every piece missing", () => {
      const { current } = renderBuild();

      expect(current.way).toBe("ai");
      expect(current.missing).toBe(4);
      expect(current.isSent).toBe(false);
    });
  });

  describe("when a reply is pasted", () => {
    it("adds the pieces one after another and stops at the last", () => {
      const build = renderBuild();
      act(() => build.current.paste());

      expect(build.current.count).toBe(1);

      wait(BUILD_STEP_MS);

      expect(build.current.count).toBe(2);

      wait(BUILD_STEP_MS);
      wait(BUILD_STEP_MS);
      wait(BUILD_STEP_MS);

      expect(build.current.count).toBe(4);
      expect(build.current.missing).toBe(0);
    });

    it("adds them all at once under reduced motion", () => {
      stubReducedMotion(true);
      const build = renderBuild();
      act(() => build.current.paste());

      expect(build.current.count).toBe(4);
    });

    it("adds the rest at once when the movement is stopped on the way", () => {
      const build = renderBuild();
      act(() => build.current.paste());
      act(() => setMotionPaused(true));
      wait(1);

      expect(build.current.count).toBe(4);
    });
  });

  describe("when the pieces are added by hand", () => {
    it("adds one with each press, never by itself", () => {
      const build = renderBuild();
      act(() => build.current.pick("blank"));
      act(() => build.current.add());
      wait(BUILD_STEP_MS * 4);

      expect(build.current.count).toBe(1);
    });
  });

  describe("when the way is changed", () => {
    it("starts again from the untouched example", () => {
      const build = renderBuild();
      const { draft: untouched } = build.current;
      act(() => build.current.paste());
      act(() => build.current.change({ ...untouched, questions: [] }));
      act(() => build.current.send());
      act(() => build.current.pick("blank"));

      expect(build.current.count).toBe(0);
      expect(build.current.isSent).toBe(false);
      expect(build.current.draft).toBe(untouched);
    });
  });
});
