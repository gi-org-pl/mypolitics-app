import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HowItWorksClosing } from "./HowItWorksClosing";

describe("<HowItWorksClosing />", () => {
  it("leads to the list of quizzes", () => {
    renderWithI18n(
      <MemoryRouter>
        <HowItWorksClosing colors={["#3F7D58", undefined]} />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Wybierz quiz" })).toHaveAttribute(
      "href",
      "/quizzes",
    );
  });
});
