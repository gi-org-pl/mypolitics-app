import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AddModuleThumbnail } from "./AddModuleThumbnail";

describe("<AddModuleThumbnail />", () => {
  describe("given the header", () => {
    it("draws the header's band, as the header has no illustration", () => {
      renderWithI18n(<AddModuleThumbnail type="header" />);

      expect(screen.getByTestId("add-module-header-drawing")).toBeVisible();
      expect(screen.queryByTestId("module-illustration")).toBeNull();
    });
  });

  describe("given a type with an illustration", () => {
    it("draws the illustration across the thumbnail's width", () => {
      renderWithI18n(<AddModuleThumbnail type="single_axis" />);

      const illustration = screen.getByTestId("module-illustration");

      expect(illustration.parentElement).toHaveClass("w-full");
    });
  });

  describe("given the compass", () => {
    it("draws it as a small map in its own frame", () => {
      renderWithI18n(<AddModuleThumbnail type="nolan_chart" />);

      const illustration = screen.getByTestId("module-illustration");

      expect(illustration.parentElement).toHaveClass("w-30");
    });
  });

  it("is for the eye only and takes no presses", () => {
    const { container } = renderWithI18n(<AddModuleThumbnail type="traits" />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstElementChild).toHaveAttribute("inert");
  });
});
