import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  FIXTURE_PROJECT_ID,
  storeSurveyRecord,
} from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { QuizCardPlay } from "./QuizCardPlay";

describe("<QuizCardPlay />", () => {
  beforeEach(() => stubReducedMotion(false));
  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
    localStorage.clear();
  });

  describe("on a tile", () => {
    it("is a white disc that gets a ring while the card is pointed at, hidden from assistive technology", () => {
      const { container } = renderWithI18n(
        <QuizCardPlay layout="tile" projectId={FIXTURE_PROJECT_ID} />,
      );
      const mark = container.firstElementChild;

      expect(mark).toHaveAttribute("aria-hidden", "true");
      expect(mark).toHaveClass("size-12", "bg-white", "group-hover:ring-5");
    });

    it("holds the bars of the start button in the axis colours", () => {
      const { container } = renderWithI18n(
        <QuizCardPlay layout="tile" projectId={FIXTURE_PROJECT_ID} />,
      );

      expect(
        container.querySelector("[data-start-bars] .bg-mp-red"),
      ).toBeInTheDocument();
    });
  });

  describe("on a featured card", () => {
    it("is a disc of the tile's size in the brand's colour, with a ring while the card is pointed at", () => {
      const { container } = renderWithI18n(
        <QuizCardPlay layout="featured" projectId={FIXTURE_PROJECT_ID} />,
      );

      expect(container.firstElementChild).toHaveClass(
        "size-12",
        "bg-gi-primary",
        "group-hover:ring-5",
      );
    });
  });

  describe("on a phone row", () => {
    it("is a smaller disc in the brand's colour, with no ring", () => {
      const { container } = renderWithI18n(
        <QuizCardPlay layout="row" projectId={FIXTURE_PROJECT_ID} />,
      );
      const mark = container.firstElementChild;

      expect(mark).toHaveClass("size-10", "bg-gi-primary");
      expect(mark?.className).not.toContain("ring");
      expect(container.querySelector("[data-start-bars]")).toHaveClass(
        "h-3.5",
        "w-3",
      );
    });
  });

  describe("given a quiz that was begun", () => {
    it("shows the continue icon and a tooltip that says to continue, still hidden from assistive technology", () => {
      storeSurveyRecord(FIXTURE_PROJECT_ID, { answers: 4 });
      const { container } = renderWithI18n(
        <QuizCardPlay layout="tile" projectId={FIXTURE_PROJECT_ID} />,
      );
      const mark = container.firstElementChild;

      expect(mark).toHaveAttribute("aria-hidden", "true");
      expect(mark).toHaveAttribute("title", "Kontynuuj quiz");
      expect(
        container
          .querySelector("[data-start-bars] > span:last-child")
          ?.getAttribute("style"),
      ).toContain("forward");
      expect(
        container.querySelector("[data-start-bars] .bg-mp-red"),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz with no progress", () => {
    it("keeps the play triangle and has no tooltip", () => {
      const { container } = renderWithI18n(
        <QuizCardPlay layout="tile" projectId={FIXTURE_PROJECT_ID} />,
      );

      expect(container.firstElementChild).not.toHaveAttribute("title");
      expect(
        container
          .querySelector("[data-start-bars] > span:last-child")
          ?.getAttribute("style"),
      ).not.toContain("forward");
    });
  });
});
