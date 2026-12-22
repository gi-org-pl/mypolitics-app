import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizHowItWorks } from "./QuizHowItWorks";

describe("<QuizHowItWorks />", () => {
  it("shows the heading and the three steps in order", () => {
    renderWithI18n(<QuizHowItWorks />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Jak to działa" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("listitem").map((step) => step.textContent),
    ).toEqual([
      "OdpowiadaszNa pytania, w swoim tempie.",
      "Dostajesz wynikOd razu, bez rejestracji.",
      "Porównujesz sięZe znajomymi, kiedy chcesz.",
    ]);
  });
});
