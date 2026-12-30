import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HomeHeroIntroSkeleton } from "./HomeHeroIntroSkeleton";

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
});
