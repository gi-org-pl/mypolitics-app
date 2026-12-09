import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MotionPauseButton } from "./MotionPauseButton";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

describe("<MotionPauseButton />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given a visitor for whom things move", () => {
    beforeEach(() => stubReducedMotion(false));

    it("offers to stop the movement", () => {
      renderWithI18n(<MotionPauseButton />);

      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });

    it("keeps its words for assistive technology alone below 360 px, where only its icon fits beside the heading", () => {
      renderWithI18n(<MotionPauseButton />);

      expect(screen.getByText("Zatrzymaj ruch")).toHaveClass(
        "max-[360px]:sr-only",
      );
    });

    it("stops it and remembers that, then offers to start it again", () => {
      renderWithI18n(<MotionPauseButton />);

      fireEvent.click(screen.getByRole("button", { name: "Zatrzymaj ruch" }));

      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBe(
        "true",
      );

      fireEvent.click(screen.getByRole("button", { name: "Wznów ruch" }));

      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBeNull();
      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });

    it("is no taller than a heading beside it", () => {
      renderWithI18n(<MotionPauseButton />);

      expect(screen.getByRole("button")).toHaveClass("h-9");
    });
  });

  describe("given a visitor who asked for less movement", () => {
    it("is not there, as nothing moves", () => {
      stubReducedMotion(true);
      renderWithI18n(<MotionPauseButton />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
