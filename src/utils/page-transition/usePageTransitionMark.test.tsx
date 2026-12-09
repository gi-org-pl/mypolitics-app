import { act, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, type NavigateFunction, useNavigate } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { usePageTransitionMark } from "./usePageTransitionMark";

// The memory router of a test keeps no history of the tab; the place of the
// entry is set by hand, as React Router sets it in the browser.
const setHistoryIndex = (idx: number) =>
  window.history.replaceState({ idx }, "");

let navigate: NavigateFunction;

const Marked = ({ children }: { children?: ReactNode }) => {
  usePageTransitionMark();
  navigate = useNavigate();

  return children;
};

const renderMarked = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Marked />
    </MemoryRouter>,
  );

const go = (path: string, idx: number) =>
  act(() => {
    setHistoryIndex(idx);
    navigate(path);
  });

const mark = () =>
  document.documentElement.getAttribute("data-page-transition");

describe("usePageTransitionMark()", () => {
  beforeEach(() => {
    stubReducedMotion(false);
    setHistoryIndex(0);
  });

  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute("data-page-transition");
  });

  describe("given the first view", () => {
    it("marks it as come forward", () => {
      renderMarked("/");

      expect(mark()).toBe("forward");
    });
  });

  describe("given a view further on", () => {
    it("marks it as come forward", () => {
      renderMarked("/");
      go("/quizzes/mypolitics", 1);

      expect(mark()).toBe("forward");
    });
  });

  describe("given a view earlier in the history", () => {
    it("marks it as come back", () => {
      renderMarked("/");
      go("/quizzes/mypolitics", 1);
      go("/", 0);

      expect(mark()).toBe("back");
    });
  });

  describe("given a result reached from its questionnaire", () => {
    it("marks it as revealed", () => {
      renderMarked("/surveys/mypolitics");
      go("/results/abc", 1);

      expect(mark()).toBe("reveal");
    });
  });

  describe("given reduced motion", () => {
    it("marks every view as not moving", () => {
      stubReducedMotion(true);
      renderMarked("/");
      go("/quizzes/mypolitics", 1);

      expect(mark()).toBe("off");
    });
  });

  describe("given motion stopped with the stop-motion button", () => {
    it("marks the view as not moving, and as it came once motion resumes", () => {
      renderMarked("/");
      go("/quizzes/mypolitics", 1);

      act(() => setMotionPaused(true));
      expect(mark()).toBe("off");

      act(() => setMotionPaused(false));
      expect(mark()).toBe("forward");
    });
  });
});
