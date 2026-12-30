import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HowItWorksHero } from "./HowItWorksHero";

describe("<HowItWorksHero />", () => {
  it("names the page, and says nothing else", () => {
    const { container } = renderWithI18n(<HowItWorksHero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Jak działa algorytm myPolitics",
      }),
    ).toBeInTheDocument();
    expect(container).toHaveTextContent(/^Jak działa algorytm myPolitics$/);
  });
});
