import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HowItWorksHero } from "./HowItWorksHero";

describe("<HowItWorksHero />", () => {
  it("names the page and says what the reader does on it", () => {
    renderWithI18n(
      <HowItWorksHero
        orientations={createHolidayExample().quiz.orientations}
      />,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Jak działa algorytm myPolitics",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Odpowiedz na pięć pytań o wakacjach/),
    ).toBeInTheDocument();
  });
});
