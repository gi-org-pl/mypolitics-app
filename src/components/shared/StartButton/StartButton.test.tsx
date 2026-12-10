import { act, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { StartButton } from "./StartButton";

const renderPill = () =>
  renderWithI18n(
    <MemoryRouter>
      <StartButton
        shape="pill"
        tone="primary"
        label="Rozpocznij quiz"
        to="/surveys/mypolitics"
      />
    </MemoryRouter>,
  );

const renderRound = () =>
  renderWithI18n(<StartButton shape="round" tone="white" />);

const getBars = (container: HTMLElement) =>
  container.querySelector("[data-start-bars]");

describe("<StartButton />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given the pill", () => {
    it("is a link named by its word, the group of its movement", () => {
      stubReducedMotion(false);
      renderPill();
      const link = screen.getByRole("link", { name: "Rozpocznij quiz" });

      expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      expect(link).toHaveClass("group/start");
    });
  });

  describe("given the round shape", () => {
    it("is a 48 px disc that only decorates the link around it", () => {
      stubReducedMotion(false);
      const { container } = renderRound();
      const disc = container.firstElementChild;

      expect(disc).toHaveAttribute("aria-hidden", "true");
      expect(disc).toHaveClass("size-12", "rounded-full");
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given movement is allowed", () => {
    it.each([
      ["pill", renderPill],
      ["round", renderRound],
    ])(
      "draws the bars in the %s and lets it sink when pressed",
      (_, render) => {
        stubReducedMotion(false);
        const { container } = render();

        expect(getBars(container)).toBeInTheDocument();
        expect(container.querySelector("[class*='scale-96']")).not.toBeNull();
      },
    );
  });

  describe("given the visitor asked the system for less motion", () => {
    it.each([
      ["pill", renderPill],
      ["round", renderRound],
    ])("draws the %s still: the plain triangle, no press", (_, render) => {
      stubReducedMotion(true);
      const { container } = render();

      expect(getBars(container)).not.toBeInTheDocument();
      expect(container.querySelector("[class*='scale-96']")).toBeNull();
    });
  });

  describe("when the movement is stopped with the stop-motion button", () => {
    it("stands still from then on", () => {
      stubReducedMotion(false);
      const { container } = renderPill();

      expect(getBars(container)).toBeInTheDocument();

      act(() => setMotionPaused(true));

      expect(getBars(container)).not.toBeInTheDocument();
      expect(screen.getByRole("link")).not.toHaveClass("active:scale-96");
    });
  });
});
