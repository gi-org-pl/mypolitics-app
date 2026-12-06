import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardThumbnail } from "./QuizCardThumbnail";

const ORIENTATIONS = [
  { name: "A", color: "#1E88E5", imageUrl: "/a.svg" },
  { name: "B", color: "#E53935", imageUrl: "/b.svg" },
];

const renderThumbnail = (
  shift = { offset: 0, isShifting: false, isLit: false },
  orientations = ORIENTATIONS,
) =>
  render(
    <QuizCardThumbnail
      slug="filozoficzny"
      name="Filozoficzny"
      colors={["#1E88E5"]}
      orientations={orientations}
      shift={shift}
    />,
  );

describe("<QuizCardThumbnail />", () => {
  describe("at rest", () => {
    it("shows the orientation of the offset, in full colour, on the quiz's background", () => {
      const { container } = renderThumbnail({
        offset: 1,
        isShifting: false,
        isLit: false,
      });

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.querySelector("[data-style]")).not.toBeNull();
      expect(
        Array.from(container.querySelectorAll("img")).map((image) =>
          image.getAttribute("src"),
        ),
      ).toEqual(["/b.svg", "/a.svg"]);
      expect(screen.getAllByTestId("orientation-avatar")[0]).toHaveClass(
        "size-11",
      );
      expect(screen.getByTestId("quiz-card-thumbnail-track")).not.toHaveClass(
        "-translate-x-16",
      );
    });
  });

  describe("while it moves on", () => {
    it("slides the next orientation in from the right", () => {
      renderThumbnail({ offset: 0, isShifting: true, isLit: true });

      expect(screen.getByTestId("quiz-card-thumbnail-track")).toHaveClass(
        "-translate-x-16",
        "duration-500",
      );
    });
  });

  describe("given a quiz without orientations", () => {
    it("shows the first letter of its name", () => {
      const { container } = renderThumbnail(undefined, []);

      expect(container).toHaveTextContent("F");
      expect(container.querySelector("img")).toBeNull();
    });
  });
});
