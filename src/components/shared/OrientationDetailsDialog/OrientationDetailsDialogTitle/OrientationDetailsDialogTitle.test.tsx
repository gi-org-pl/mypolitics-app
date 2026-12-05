import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogTitle } from "./OrientationDetailsDialogTitle";

const getBlock = () => screen.getByTestId("orientation-details-band");

describe("<OrientationDetailsDialogTitle />", () => {
  describe("given an orientation of a known kind with a colour", () => {
    it("tints the block with its colour and shows its mark, its kind for the eye and its name", () => {
      renderWithI18n(
        <OrientationDetailsDialogTitle
          orientation={createOrientation("greens", "Zieloni", {
            type: "party",
            color: "#249668",
          })}
          name="Zieloni"
        />,
      );

      expect(getBlock()).toHaveClass(
        "bg-(--orientation-color)/10",
        "rounded-2xl",
      );
      expect(getBlock().style.getPropertyValue("--orientation-color")).toBe(
        "#249668",
      );
      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-8");
      expect(screen.getByText("Partia")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Zieloni")).toBeInTheDocument();
    });
  });

  describe("given an orientation of no known kind and no colour", () => {
    it("is a grey block with no kind", () => {
      renderWithI18n(
        <OrientationDetailsDialogTitle
          orientation={createOrientation("x", "Inna", { type: "other" })}
          name="Inna"
        />,
      );

      expect(getBlock()).toHaveClass("bg-gi-ash");
      expect(getBlock()).not.toHaveAttribute("style");
      expect(getBlock().textContent).toBe("Inna");
    });
  });
});
