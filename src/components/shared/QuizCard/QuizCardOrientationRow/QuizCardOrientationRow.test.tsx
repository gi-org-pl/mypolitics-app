import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardOrientationRow } from "./QuizCardOrientationRow";

const ORIENTATIONS = [
  { name: "A", color: "#1E88E5", imageUrl: "/a.svg" },
  { name: "B", color: "#E53935", imageUrl: "/b.svg" },
  { name: "C", color: "#43A047", imageUrl: "/c.svg" },
];

const getImages = () =>
  Array.from(document.querySelectorAll("img")).map((image) =>
    image.getAttribute("src"),
  );

describe("<QuizCardOrientationRow />", () => {
  describe("at rest", () => {
    it("repeats the orientations from the offset across the row, hidden from assistive technology", () => {
      render(
        <QuizCardOrientationRow
          orientations={ORIENTATIONS}
          shift={{ offset: 1, isShifting: false, isLit: false }}
        />,
      );

      const row = screen.getByTestId("quiz-card-orientation-row");

      expect(row).toHaveAttribute("aria-hidden", "true");
      expect(row).toHaveAttribute("data-lit", "false");
      expect(getImages()).toHaveLength(21);
      expect(getImages().slice(0, 4)).toEqual([
        "/b.svg",
        "/c.svg",
        "/a.svg",
        "/b.svg",
      ]);
      expect(screen.getByTestId("quiz-card-orientation-track")).not.toHaveClass(
        "-translate-x-(--row-step)",
      );
    });

    it("peeks from below the edge and lifts on hover, focus and touch", () => {
      render(
        <QuizCardOrientationRow
          orientations={ORIENTATIONS}
          shift={{ offset: 0, isShifting: false, isLit: false }}
        />,
      );

      expect(
        screen.getByTestId("quiz-card-orientation-track").parentElement,
      ).toHaveClass(
        "translate-y-2.5",
        "group-hover:translate-y-0",
        "group-focus-visible:translate-y-0",
        "group-active:translate-y-0",
      );
    });
  });

  describe("while it moves one place", () => {
    it("slides by one place, eased, and is lit", () => {
      render(
        <QuizCardOrientationRow
          orientations={ORIENTATIONS}
          shift={{ offset: 0, isShifting: true, isLit: true }}
        />,
      );

      expect(screen.getByTestId("quiz-card-orientation-track")).toHaveClass(
        "-translate-x-(--row-step)",
        "duration-500",
        "ease-[cubic-bezier(0.65,0,0.35,1)]",
      );
      expect(screen.getByTestId("quiz-card-orientation-row")).toHaveAttribute(
        "data-lit",
        "true",
      );
    });
  });
});
