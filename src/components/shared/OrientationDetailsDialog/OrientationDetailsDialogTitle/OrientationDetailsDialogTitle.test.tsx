import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogTitle } from "./OrientationDetailsDialogTitle";

describe("<OrientationDetailsDialogTitle />", () => {
  it("is the chip of a module title: the symbol and the name, in the colour of the orientation", () => {
    renderWithI18n(
      <OrientationDetailsDialogTitle
        orientation={createOrientation("greens", "Zieloni", {
          color: "#249668",
          imageUrl: "https://example.com/zieloni.svg",
        })}
        name="Zieloni"
      />,
    );

    const chip = screen.getByTestId("orientation-chip");

    expect(chip).toHaveAttribute("data-look", "emphasised");
    expect(chip).toHaveTextContent("Zieloni");
    expect(chip.style.getPropertyValue("--chip-color")).toBe("#249668");
    expect(screen.getByTestId("orientation-chip-image")).toHaveAttribute(
      "src",
      "https://example.com/zieloni.svg",
    );
  });
});
