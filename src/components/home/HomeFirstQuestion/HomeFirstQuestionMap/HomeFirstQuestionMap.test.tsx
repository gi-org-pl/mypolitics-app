import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeFirstQuestionMap } from "./HomeFirstQuestionMap";

describe("<HomeFirstQuestionMap />", () => {
  it("is one image of the map with the dot in the middle and no quadrant filled", () => {
    renderWithI18n(<HomeFirstQuestionMap />);

    const map = screen.getByRole("img", {
      name: "Mapa poglądów z Twoją kropką na środku",
    });

    expect(map).toBeInTheDocument();
    const dot = screen.getByTestId("nolan-chart-dot");

    expect(dot.style.getPropertyValue("--nolan-x")).toBe("50%");
    expect(dot.style.getPropertyValue("--nolan-y")).toBe("50%");
  });
});
