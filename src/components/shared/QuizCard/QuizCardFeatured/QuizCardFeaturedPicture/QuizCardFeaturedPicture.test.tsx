import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { OrientationRowShift } from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";

import { QuizCardFeaturedPicture } from "./QuizCardFeaturedPicture";

const ORIENTATIONS: QuizCatalogueOrientation[] = [
  { name: "A", color: "#43A047", imageUrl: "/a.svg" },
  { name: "B", color: "#1E88E5", imageUrl: "/b.svg" },
  { name: "C", color: "#E53935", imageUrl: "/c.svg" },
  { name: "D", color: "#FDD835", imageUrl: "/d.svg" },
];
const AT_REST: OrientationRowShift = {
  offset: 0,
  isShifting: false,
};

const renderPicture = ({
  orientations = ORIENTATIONS,
  shift = AT_REST,
  lead = 3,
}: {
  orientations?: QuizCatalogueOrientation[];
  shift?: OrientationRowShift;
  lead?: number;
} = {}) =>
  render(
    <QuizCardFeaturedPicture
      slug="prezydencki2025"
      colors={["#1E88E5", "#E53935"]}
      orientations={orientations}
      shift={shift}
      lead={lead}
    />,
  );

const getSources = (container: HTMLElement) =>
  [...container.querySelectorAll("img")].map((image) =>
    image.getAttribute("src"),
  );

describe("<QuizCardFeaturedPicture />", () => {
  describe("at rest", () => {
    it("draws the quiz's background and eight places of orientations, repeated, hidden from assistive technology", () => {
      const { container } = renderPicture();

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.querySelector("[data-style]")).not.toBeNull();
      expect(getSources(container)).toEqual([
        "/a.svg",
        "/b.svg",
        "/c.svg",
        "/d.svg",
        "/a.svg",
        "/b.svg",
        "/c.svg",
        "/d.svg",
      ]);
    });

    it("sizes the row by the picture's width, a container of its own", () => {
      const { container } = renderPicture();

      expect(container.firstElementChild).toHaveClass(
        "@container",
        "md:w-[42%]",
        "md:max-w-80",
      );
      expect(
        screen.getByTestId("quiz-card-featured-track").parentElement,
      ).toHaveClass(
        "[--row-pitch:calc(100cqw/4)]",
        "md:[--row-pitch:calc(100cqw/3)]",
      );
    });

    it("stands still", () => {
      renderPicture();

      expect(screen.getByTestId("quiz-card-featured-track")).not.toHaveClass(
        "transition-transform",
      );
    });
  });

  describe("while the row moves", () => {
    it("slides right by the lead, from the place it stood", () => {
      const { container } = renderPicture({
        shift: { offset: 0, isShifting: true },
      });

      expect(screen.getByTestId("quiz-card-featured-track")).toHaveClass(
        "translate-x-[calc(var(--row-pitch)*var(--row-lead))]",
        "transition-transform",
      );
      expect(getSources(container)[0]).toBe("/a.svg");
    });
  });

  describe("once the row has moved", () => {
    it("starts with the orientations that came in from the left", () => {
      const { container } = renderPicture({
        shift: { offset: 1, isShifting: false },
        lead: 1,
      });

      expect(getSources(container).slice(0, 2)).toEqual(["/d.svg", "/a.svg"]);
    });
  });

  describe("given no orientations", () => {
    it("draws the background alone", () => {
      const { container } = renderPicture({ orientations: [] });

      expect(
        screen.queryByTestId("quiz-card-featured-track"),
      ).not.toBeInTheDocument();
      expect(container.querySelector("[data-style]")).not.toBeNull();
    });
  });

  describe("while the page of its quiz comes", () => {
    it("is named to grow into the band of that page", () => {
      const { container } = render(
        <QuizCardFeaturedPicture
          slug="prezydencki2025"
          colors={["#1E88E5"]}
          orientations={ORIENTATIONS}
          shift={AT_REST}
          lead={3}
        />,
        {
          wrapper: createPageTransitionWrapper("/", "/quizzes/prezydencki2025"),
        },
      );

      expect(
        container.querySelector<HTMLElement>("[aria-hidden]")?.style
          .viewTransitionName,
      ).toBe("quiz-prezydencki2025");
    });
  });

  describe("with no transition", () => {
    it("has no name", () => {
      const { container } = renderPicture();

      expect(
        container.querySelector<HTMLElement>("[aria-hidden]")?.style
          .viewTransitionName,
      ).toBe("");
    });
  });

  describe("given orientations with avatars of the editor", () => {
    it("draws their avatars", () => {
      renderPicture({
        orientations: ORIENTATIONS.map((orientation) => ({
          name: orientation.name,
          color: orientation.color,
          avatar: { kind: "emoji", emoji: "📚" },
        })),
      });

      expect(screen.getAllByTestId("avatar-renderer").length).toBeGreaterThan(
        0,
      );
    });
  });
});
