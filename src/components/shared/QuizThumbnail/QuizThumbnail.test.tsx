import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizThumbnail } from "./QuizThumbnail";
import type { QuizThumbnailProps } from "./QuizThumbnail.types";

const ORIENTATIONS: QuizThumbnailProps["orientations"] = [
  { name: "A", color: "#1E88E5", imageUrl: "/a.svg" },
  { name: "B", color: "#E53935", imageUrl: "/b.svg" },
];

const renderThumbnail = (
  shift = { offset: 0, isShifting: false },
  orientations = ORIENTATIONS,
) =>
  render(
    <QuizThumbnail
      slug="filozoficzny"
      name="Filozoficzny"
      colors={["#1E88E5"]}
      orientations={orientations}
      shift={shift}
    />,
  );

describe("<QuizThumbnail />", () => {
  describe("at rest", () => {
    it("shows the orientation of the offset, in full colour, on the quiz's background", () => {
      const { container } = renderThumbnail({
        offset: 1,
        isShifting: false,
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
      expect(screen.getByTestId("quiz-thumbnail-track")).not.toHaveClass(
        "-translate-x-16",
      );
    });
  });

  describe("given an orientation with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      renderThumbnail(undefined, [
        { ...ORIENTATIONS[0], avatar: { kind: "emoji", emoji: "🗽" } },
      ]);

      expect(screen.getAllByTestId("avatar-renderer")[0]).toHaveTextContent(
        "🗽",
      );
    });
  });

  describe("while it moves on", () => {
    it("slides the next orientation in from the right", () => {
      renderThumbnail({ offset: 0, isShifting: true });

      expect(screen.getByTestId("quiz-thumbnail-track")).toHaveClass(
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

    it("shows a whole emoji when the name starts with one", () => {
      render(
        <QuizThumbnail
          slug="klimat"
          name="🌳 Klimat"
          colors={["#1E88E5"]}
          orientations={[]}
        />,
      );

      expect(screen.getByText("🌳")).toBeInTheDocument();
    });
  });

  describe("given no shift", () => {
    it("rests on the first orientation", () => {
      const { container } = render(
        <QuizThumbnail
          slug="filozoficzny"
          name="Filozoficzny"
          colors={["#1E88E5"]}
          orientations={ORIENTATIONS}
        />,
      );

      expect(container.querySelector("img")).toHaveAttribute("src", "/a.svg");
    });
  });

  describe("given the small size", () => {
    it("is a 44 px picture with a 30 px orientation that slides by 44 px", () => {
      const { container } = render(
        <QuizThumbnail
          slug="filozoficzny"
          name="Filozoficzny"
          colors={["#1E88E5"]}
          orientations={ORIENTATIONS}
          shift={{ offset: 0, isShifting: true }}
          size="small"
        />,
      );

      expect(container.firstElementChild).toHaveClass("size-11");
      expect(screen.getAllByTestId("orientation-avatar")[0]).toHaveClass(
        "size-7.5",
      );
      expect(screen.getByTestId("quiz-thumbnail-track")).toHaveClass(
        "-translate-x-11",
      );
    });

    it("shows a smaller first letter of a quiz without orientations", () => {
      const { container } = render(
        <QuizThumbnail
          slug="filozoficzny"
          name="Filozoficzny"
          colors={["#1E88E5"]}
          orientations={[]}
          size="small"
        />,
      );

      expect(screen.getByText("F")).toHaveClass("text-lg");
      expect(container.querySelector("img")).toBeNull();
    });
  });

  describe("given a style", () => {
    it("puts it on the picture", () => {
      const { container } = render(
        <QuizThumbnail
          slug="filozoficzny"
          name="Filozoficzny"
          colors={["#1E88E5"]}
          orientations={ORIENTATIONS}
          style={{ viewTransitionName: "quiz-filozoficzny" }}
        />,
      );

      expect(
        container.querySelector<HTMLElement>("[aria-hidden]")?.style
          .viewTransitionName,
      ).toBe("quiz-filozoficzny");
    });
  });
});
