import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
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

  it("draws the avatar in the chip when the orientation has avatar keys", () => {
    renderWithI18n(
      <OrientationDetailsDialogTitle
        orientation={createOrientation("greens", "Zieloni", {
          color: "#249668",
          avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
        })}
        name="Zieloni"
      />,
    );

    expect(
      within(screen.getByTestId("orientation-chip")).getByTestId(
        "avatar-renderer",
      ),
    ).toBeTruthy();
  });
});
