import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HERO_NAME_CLASS_NAME } from "../HomeHero.constants";
import { HomeHeroIntroSkeleton } from "./HomeHeroIntroSkeleton";
import { NAME_LINES, TEXT_LINES } from "./HomeHeroIntroSkeleton.constants";

describe("<HomeHeroIntroSkeleton />", () => {
  it("draws shapes only: no text, no heading and nothing to press", () => {
    const { container } = render(<HomeHeroIntroSkeleton />);

    expect(screen.getByTestId("home-hero-intro-skeleton")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container).toHaveTextContent("");
    expect(container.querySelector("h1, a, button")).toBeNull();
    // The chips of the facts, as tall as the real ones.
    expect(container.querySelectorAll(".h-10")).toHaveLength(3);
  });

  it("holds the name in the type of the real heading, over the lines of the text", () => {
    render(<HomeHeroIntroSkeleton />);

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
