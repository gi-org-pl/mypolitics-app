import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderInRoutes } from "@/utils/vitest/renderInRoutes";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";

import { QuizCardTitle } from "./QuizCardTitle";
import type { QuizCardTitleProps } from "./QuizCardTitle.types";

const renderTitle = (props: Partial<QuizCardTitleProps> = {}) =>
  render(
    <MemoryRouter>
      <QuizCardTitle
        name="Filozoficzny"
        layout="tile"
        to="/quizzes/filozoficzny"
        {...props}
      />
    </MemoryRouter>,
  );

describe("<QuizCardTitle />", () => {
  describe("given no page to lead to", () => {
    it("is the heading alone, with no link", () => {
      renderTitle({ to: undefined });

      expect(
        screen.getByRole("heading", { level: 3, name: "Filozoficzny" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a name", () => {
    it("is a heading of level 3 holding the card's link, named by the quiz", () => {
      renderTitle({ describedBy: "facts" });

      const heading = screen.getByRole("heading", {
        level: 3,
        name: "Filozoficzny",
      });
      const link = screen.getByRole("link", { name: "Filozoficzny" });

      expect(heading).toHaveClass("text-white", "wrap-break-word");
      expect(heading).toContainElement(link);
      expect(link).toHaveAttribute("href", "/quizzes/filozoficzny");
      expect(link).toHaveAttribute("aria-describedby", "facts");
    });

    it("stretches the link over the card and marks it for the card's outline", () => {
      renderTitle();

      const link = screen.getByRole("link");

      expect(link).toHaveAttribute("data-quiz-card-link");
      expect(link).toHaveClass("after:absolute", "after:inset-0");
    });

    it.each(["tile", "featured"] as const)(
      "takes the room beside the play mark on a %s card",
      (layout) => {
        renderTitle({ layout });

        expect(screen.getByRole("heading")).toHaveClass("min-w-0", "flex-1");
      },
    );

    it("is a heading of level 2 when asked", () => {
      renderTitle({ level: 2 });

      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
        "Filozoficzny",
      );
    });

    it("is in the brand's colour at 20 px on a featured card", () => {
      renderTitle({ layout: "featured" });

      expect(screen.getByRole("heading")).toHaveClass(
        "text-gi-primary",
        "text-xl",
      );
    });

    it("is in the brand's colour on a phone row", () => {
      renderTitle({ layout: "row" });

      expect(screen.getByRole("heading")).toHaveClass("text-gi-primary");
    });
  });

  describe("given a logo", () => {
    it("shows the logo, in white on a tile, naming the link by the quiz", () => {
      renderTitle({ name: "Wyborczy 2023", logoUrl: "/logo.svg" });

      const logo = screen.getByRole("img", { name: "Wyborczy 2023" });

      expect(logo).toHaveAttribute("src", "/logo.svg");
      expect(logo).toHaveClass("brightness-0", "invert");
      expect(
        screen.getByRole("link", { name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
    });

    it("keeps the logo's own colour on a featured card", () => {
      renderTitle({ logoUrl: "/logo.svg", layout: "featured" });

      expect(screen.getByRole("img")).toHaveClass("h-7");
      expect(screen.getByRole("img")).not.toHaveClass("invert");
    });

    it("keeps the logo's own colour on a phone row", () => {
      renderTitle({ logoUrl: "/logo.svg", layout: "row" });

      expect(screen.getByRole("img")).not.toHaveClass("invert");
    });
  });

  describe("when the logo fails to load", () => {
    it("gives way to the name", () => {
      renderTitle({ name: "Wyborczy 2023", logoUrl: "/broken.svg" });

      fireEvent.error(screen.getByRole("img"));

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByRole("heading")).toHaveTextContent("Wyborczy 2023");
    });
  });

  describe("when its link is followed", () => {
    let restore = () => undefined as void;

    afterEach(() => {
      restore();
      vi.unstubAllGlobals();
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, opens the quiz's page with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();

        restore = transitions.restore;
        renderInRoutes(
          <QuizCardTitle
            name="Filozoficzny"
            layout="tile"
            to="/quizzes/filozoficzny"
          />,
          ["/quizzes/:quizSlug"],
        );
        fireEvent.click(screen.getByRole("link", { name: "Filozoficzny" }));

        expect(
          await screen.findByText("Arrived at /quizzes/filozoficzny"),
        ).toBeInTheDocument();
        expect(transitions.start).toHaveBeenCalledTimes(count);
      },
    );
  });
});
