import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { StartButtonPill } from "./StartButtonPill";
import type { StartButtonPillViewProps } from "./StartButtonPill.types";

const renderPill = (props: Partial<StartButtonPillViewProps> = {}) =>
  render(
    <MemoryRouter>
      <StartButtonPill
        shape="pill"
        tone="primary"
        label="Rozwiąż quiz"
        to="/surveys/mypolitics"
        isStill={false}
        {...props}
      />
    </MemoryRouter>,
  );

const getLink = () => screen.getByRole("link", { name: "Rozwiąż quiz" });

describe("<StartButtonPill />", () => {
  describe("given a route of the app", () => {
    it("is a link to it with the word and then the triangle", () => {
      renderPill();

      expect(getLink()).toHaveAttribute("href", "/surveys/mypolitics");
      expect(getLink().lastElementChild).toHaveAttribute("data-start-bars");
    });
  });

  describe("given a handler of the press", () => {
    it("calls it with the press, which may keep the link from opening", () => {
      const onClick = vi.fn((event: { preventDefault: () => void }) =>
        event.preventDefault(),
      );

      renderPill({ onClick });

      const wasFollowed = fireEvent.click(getLink());

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(wasFollowed).toBe(false);
    });
  });

  describe("given an address outside the app", () => {
    it("is a plain link to it", () => {
      renderPill({
        to: "https://mypolitics.pl/quizzes/wyborczy2023",
        isExternal: true,
      });

      expect(getLink()).toHaveAttribute(
        "href",
        "https://mypolitics.pl/quizzes/wyborczy2023",
      );
    });
  });

  describe("given marks for other code", () => {
    it.each([
      [false, "/surveys/mypolitics"],
      [true, "https://mypolitics.pl/quizzes/wyborczy2023"],
    ])("puts them on the link (outside the app: %s)", (isExternal, to) => {
      renderPill({
        to,
        isExternal,
        dataAttributes: { "data-sticky-start-yield": "" },
      });

      expect(getLink()).toHaveAttribute("data-sticky-start-yield", "");
    });
  });

  describe("given the teal fill", () => {
    it("is the primary Athena button, with a border forced colours draw and a teal focus outline", () => {
      renderPill();

      expect(getLink()).toHaveClass(
        "bg-gi-primary",
        "text-white",
        "border-transparent",
        "focus-visible:outline-gi-primary",
      );
    });
  });

  describe("given the white fill", () => {
    it("is white with teal text, gi-ash when pointed at, with a white focus outline for a dark surface", () => {
      renderPill({ tone: "white" });

      expect(getLink()).toHaveClass(
        "bg-white",
        "text-gi-primary",
        "border-white",
        "hover:bg-gi-ash",
        "focus-visible:outline-white",
      );
    });
  });

  describe("given the place's own classes", () => {
    it("adds them after its own, so they win", () => {
      renderPill({ className: "h-14 pl-6 text-lg" });

      expect(getLink()).toHaveClass("h-14", "pl-6", "text-lg", "gap-3");
      expect(getLink()).not.toHaveClass("text-sm");
    });
  });

  describe("given movement is allowed", () => {
    it("sinks when pressed and lets the word step back for the bars", () => {
      renderPill();

      expect(getLink()).toHaveClass("active:scale-96", "duration-150");
      expect(screen.getByText("Rozwiąż quiz")).toHaveClass(
        "pointer-fine:group-hover/start:-translate-x-1",
        "group-focus-visible/start:-translate-x-1",
      );
    });
  });

  describe("when still", () => {
    it("keeps only the colour change: no press, the word in place, the plain triangle", () => {
      renderPill({ isStill: true });

      expect(getLink()).not.toHaveClass("active:scale-96");
      expect(getLink()).toHaveClass("hover:bg-gi-primary-hover");
      expect(screen.getByText("Rozwiąż quiz")).not.toHaveAttribute("class");
      expect(
        getLink().querySelector("[data-start-bars]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a pill compact on a phone", () => {
    it("keeps the word as its name, hidden on a phone only", () => {
      renderPill({ isCompactOnPhone: true });

      expect(getLink()).toBeInTheDocument();
      expect(screen.getByText("Rozwiąż quiz")).toHaveClass("max-md:sr-only");
    });
  });

  describe("given a pill that is not compact", () => {
    it("shows its word at every width", () => {
      renderPill({ isStill: true });

      expect(screen.getByText("Rozwiąż quiz")).not.toHaveAttribute("class");
    });
  });
});
