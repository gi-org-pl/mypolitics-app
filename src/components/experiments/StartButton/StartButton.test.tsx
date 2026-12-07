import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartButton } from "./StartButton";

// A system that allows movement; jsdom has no media queries, and without
// one the app stands still.
const allowMotion = () =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

describe("<StartButton />", () => {
  beforeEach(allowMotion);
  afterEach(() => vi.unstubAllGlobals());

  describe("given the round shape", () => {
    it("is a 48 px button named for assistive technology, with no visible word", () => {
      renderWithI18n(<StartButton concept="bars" shape="round" />);
      const button = screen.getByRole("button", { name: "Rozpocznij quiz" });

      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveClass("size-12", "rounded-full");
      expect(button).not.toHaveTextContent("Rozpocznij");
    });
  });

  describe("given the pill", () => {
    it("shows the word, which is its name", () => {
      renderWithI18n(<StartButton concept="progress" shape="pill" />);
      const button = screen.getByRole("button", { name: "Rozpocznij" });

      expect(button).toHaveClass("h-13", "pl-6", "pr-5.5");
    });

    describe("of the bars", () => {
      it("lets the word step back to make room for the bars", () => {
        renderWithI18n(<StartButton concept="bars" shape="pill" />);

        expect(screen.getByText("Rozpocznij")).toHaveClass(
          "group-hover:-translate-x-1",
        );
      });
    });

    describe("of the compass", () => {
      it("leaves a thin margin around its disc", () => {
        renderWithI18n(<StartButton concept="compass" shape="pill" />);

        expect(screen.getByRole("button")).toHaveClass("pr-2");
      });
    });
  });

  describe("given a dark surface", () => {
    it("is white, with a white focus outline", () => {
      renderWithI18n(
        <StartButton concept="bars" shape="pill" surface="dark" />,
      );

      expect(screen.getByRole("button")).toHaveClass(
        "bg-white",
        "text-gi-primary",
        "focus-visible:outline-white",
      );
    });
  });

  describe("given a light surface", () => {
    it("is teal, with a teal focus outline", () => {
      renderWithI18n(
        <StartButton concept="bars" shape="pill" surface="light" />,
      );

      expect(screen.getByRole("button")).toHaveClass(
        "bg-gi-primary",
        "text-white",
        "focus-visible:outline-gi-primary",
      );
    });
  });

  describe("given movement is allowed", () => {
    it("draws the concept and sinks a little when pressed", () => {
      const { container } = renderWithI18n(
        <StartButton concept="bars" shape="round" />,
      );
      const button = screen.getByRole("button");

      expect(button).not.toHaveAttribute("data-still");
      expect(button).toHaveClass("active:scale-96");
      expect(
        container.querySelector("[data-concept='bars']"),
      ).toBeInTheDocument();
    });
  });

  describe("given the still version is asked for", () => {
    it("draws the plain triangle and only changes colour", () => {
      const { container } = renderWithI18n(
        <StartButton concept="bars" shape="round" isMotionReduced />,
      );
      const button = screen.getByRole("button");

      expect(button).toHaveAttribute("data-still", "true");
      expect(button).not.toHaveClass("active:scale-96");
      expect(button).toHaveClass("hover:bg-gi-primary-hover");
      expect(
        container.querySelector("[data-concept='bars']"),
      ).not.toBeInTheDocument();
    });
  });

  describe("when clicked", () => {
    it("calls the handler", () => {
      const handleClick = vi.fn();

      renderWithI18n(
        <StartButton concept="compass" shape="round" onClick={handleClick} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });
});
