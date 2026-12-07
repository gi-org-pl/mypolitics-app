import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartButtonBoard } from "./StartButtonBoard";

const allowMotion = () =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

describe("<StartButtonBoard />", () => {
  beforeEach(allowMotion);
  afterEach(() => vi.unstubAllGlobals());

  describe("when drawn", () => {
    it("shows the three concepts, each round and long on both surfaces, and the stop-motion button", () => {
      renderWithI18n(<StartButtonBoard />);

      expect(
        screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
      ).toEqual(["A. Bars", "B. Compass", "C. Progress"]);
      expect(
        screen.getAllByRole("button", { name: "Rozpocznij quiz" }),
      ).toHaveLength(6);
      expect(
        screen.getAllByRole("button", { name: "Rozpocznij" }),
      ).toHaveLength(6);
      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the still version is asked for", () => {
    it("passes it to every button", () => {
      const { container } = renderWithI18n(
        <StartButtonBoard isMotionReduced />,
      );

      expect(container.querySelectorAll("[data-still]")).toHaveLength(12);
    });
  });
});
