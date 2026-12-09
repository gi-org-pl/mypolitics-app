import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizOrientationRow } from "./QuizOrientationRow";
import type { QuizOrientationRowProps } from "./QuizOrientationRow.types";

const ORIENTATIONS = [
  { name: "A", color: "#1E88E5", imageUrl: "/a.svg" },
  { name: "B", color: "#E53935", imageUrl: "/b.svg" },
  { name: "C", color: "#43A047", imageUrl: "/c.svg" },
];

const AT_REST = { offset: 0, isShifting: false, isLit: false };

const renderRow = (props: Partial<QuizOrientationRowProps> = {}) =>
  render(
    <QuizOrientationRow
      orientations={ORIENTATIONS}
      shift={AT_REST}
      base="#00596D"
      {...props}
    />,
  );

const getImages = () =>
  Array.from(document.querySelectorAll("img")).map((image) =>
    image.getAttribute("src"),
  );

const getRow = () => screen.getByTestId("quiz-orientation-row");
const getTrack = () => screen.getByTestId("quiz-orientation-track");

describe("<QuizOrientationRow />", () => {
  describe("at rest", () => {
    it("repeats the orientations from the offset across the row, hidden from assistive technology", () => {
      renderRow({ shift: { ...AT_REST, offset: 1 } });

      expect(getRow()).toHaveAttribute("aria-hidden", "true");
      expect(getRow()).toHaveAttribute("data-lit", "false");
      expect(getImages()).toHaveLength(21);
      expect(getImages().slice(0, 4)).toEqual([
        "/b.svg",
        "/c.svg",
        "/a.svg",
        "/b.svg",
      ]);
      expect(getTrack()).not.toHaveClass("-translate-x-(--row-step)");
    });

    it("peeks from below the edge and lifts on a mouse's hover and on focus, not under a finger", () => {
      renderRow();

      expect(getTrack().parentElement).toHaveClass(
        "translate-y-2.5",
        "pointer-fine:group-hover:translate-y-0",
        "group-has-focus-visible:translate-y-0",
        "motion-reduce:transition-none",
      );
      expect(getTrack().parentElement?.className).not.toMatch(
        /(^|\s)(group-active|group-hover):/,
      );
    });

    it("lays the picture's colour under its veils and side fades", () => {
      renderRow();

      expect(getRow().style.getPropertyValue("--orientation-row-base")).toBe(
        "#00596D",
      );
    });
  });

  describe("while it moves one place", () => {
    it("slides by one place, eased, and is lit", () => {
      renderRow({ shift: { offset: 0, isShifting: true, isLit: true } });

      expect(getTrack()).toHaveClass(
        "-translate-x-(--row-step)",
        "duration-500",
        "ease-[cubic-bezier(0.65,0,0.35,1)]",
      );
      expect(getRow()).toHaveAttribute("data-lit", "true");
    });
  });

  describe("given the card size", () => {
    it("draws 36 px orientations, 44 px from the tablet up, with 48 / 72 px fades", () => {
      renderRow({ size: "card" });

      expect(getRow()).toHaveClass("[--row-size:36px]", "md:[--row-size:44px]");
      expect(screen.getAllByTestId("orientation-avatar")[0]).toHaveClass(
        "size-9",
        "md:size-11",
      );
      expect(getRow().querySelector(".bg-linear-to-r")).toHaveClass(
        "w-12",
        "md:w-18",
      );
    });
  });

  describe("given the band size", () => {
    it("draws more and bigger orientations with wider fades", () => {
      renderRow({ size: "band" });

      expect(getImages()).toHaveLength(25);
      expect(getRow()).toHaveClass(
        "[--row-size:40px]",
        "md:[--row-size:52px]",
        "md:[--row-gap:12px]",
      );
      expect(screen.getAllByTestId("orientation-avatar")[0]).toHaveClass(
        "size-10",
        "md:size-13",
      );
      expect(getRow().querySelector(".bg-linear-to-l")).toHaveClass(
        "w-14",
        "md:w-30",
      );
    });
  });

  describe("given no orientation", () => {
    it("draws an empty row", () => {
      renderRow({ orientations: [] });

      expect(getImages()).toHaveLength(0);
    });
  });
});
