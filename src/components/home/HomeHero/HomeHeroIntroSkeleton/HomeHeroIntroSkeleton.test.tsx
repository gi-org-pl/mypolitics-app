import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HERO_NAME_CLASS_NAME } from "../HomeHero.constants";
import { HomeHeroIntroSkeleton } from "./HomeHeroIntroSkeleton";
import { NAME_LINES, TEXT_LINES } from "./HomeHeroIntroSkeleton.constants";

describe("<HomeHeroIntroSkeleton />", () => {
  it("shows shapes only: no heading and nothing to press", () => {
    const { container } = renderWithI18n(<HomeHeroIntroSkeleton />);

    expect(screen.getByTestId("home-hero-intro-skeleton")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container.querySelector("h1, a, button")).toBeNull();
  });

  it("sizes the chips by the texts of the facts, unseen", () => {
    renderWithI18n(<HomeHeroIntroSkeleton />);

    for (const label of ["102", "405 tys.", "15 min"]) {
      expect(screen.getByText(label)).toHaveClass("invisible");
    }
  });

  it("holds the name in the type of the real heading, over the lines of the text", () => {
    renderWithI18n(<HomeHeroIntroSkeleton />);

    const [name, text] = screen.getByTestId(
      "home-hero-intro-skeleton",
    ).children;

    expect(name).toHaveClass(HERO_NAME_CLASS_NAME);
    expect(name.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
      NAME_LINES.length,
    );
    expect(text.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
      TEXT_LINES.length,
    );
  });
});
