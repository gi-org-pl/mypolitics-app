import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizHowItWorks } from "./QuizHowItWorks";

const renderSection = () =>
  renderWithI18n(
    <MemoryRouter>
      <QuizHowItWorks />
    </MemoryRouter>,
  );

describe("<QuizHowItWorks />", () => {
  it("shows the heading and the three steps in order", () => {
    renderSection();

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

  it("leads to the page that shows how the result is calculated", () => {
    renderSection();

    expect(
      screen.getByRole("link", { name: "Zobacz, jak liczymy wynik" }),
    ).toHaveAttribute("href", PATHS.howItWorks);
  });
});
