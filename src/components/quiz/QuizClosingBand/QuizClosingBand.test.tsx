import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import { QuizClosingBand } from "./QuizClosingBand";

const COLORS = ["#945BA4", "#4EB96F"];

describe("<QuizClosingBand />", () => {
  it("shows its line and a white action to the questionnaire over the background", () => {
    const { container } = renderWithI18n(
      <MemoryRouter>
        <QuizClosingBand
          slug="mypolitics"
          colors={COLORS}
          action={
            <QuizStartLink
              start={{ type: "survey", slug: "mypolitics" }}
              appearance="light"
            />
          }
        />
      </MemoryRouter>,
    );

    expect(
      screen.getByText("Poznaj lepiej siebie i innych"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Rozwiąż quiz" })).toHaveAttribute(
      "href",
      "/surveys/mypolitics",
    );
    expect(screen.getByRole("link", { name: "Rozwiąż quiz" })).toHaveClass(
      "bg-white",
    );
    expect(container.querySelector("[data-style]")).not.toBeNull();
  });

  it("shows only its line over the background without an action", () => {
    const { container } = renderWithI18n(
      <QuizClosingBand slug="mypolitics" colors={COLORS} />,
    );

    expect(
      screen.getByText("Poznaj lepiej siebie i innych"),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(container.querySelector("[data-style]")).not.toBeNull();
  });

  it("keeps its white text at 4.5:1 on the band's base", () => {
    const { base } = getQuizBackground({
      slug: "mypolitics",
      colors: COLORS,
      width: 1440,
      height: 400,
      mode: "dark",
    });

    expect(getContrastRatio(base, "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });
});
