import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarSwatchChoice } from "./AvatarSwatchChoice";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const setup = (slot: string, config: AvatarConfig = FIGURE) => {
  const onChange = vi.fn();

  renderWithI18n(
    <AvatarSwatchChoice slot={slot} config={config} onChange={onChange} />,
  );

  return onChange;
};

describe("<AvatarSwatchChoice />", () => {
  describe("given a colour", () => {
    it("names the row and offers a named dot per swatch, the chosen one ringed", () => {
      setup("hair");

      expect(
        screen.getByRole("radiogroup", { name: "Kolor włosów" }),
      ).toBeTruthy();
      expect(
        screen
          .getAllByRole("radio")
          .map((radio) => radio.getAttribute("aria-label")),
      ).toEqual([
        "Platynowy",
        "Blond",
        "Ciemny blond",
        "Jasnobrązowy",
        "Brązowy",
        "Ciemny",
        "Szpakowaty",
        "Siwy",
      ]);

      const chosen = screen.getByRole("radio", { name: "Ciemny blond" });
      const tile = chosen.closest("label") as HTMLLabelElement;

      expect(chosen).toHaveAttribute("aria-checked", "true");
      expect(tile.className).toContain("border-gi-primary");
      expect(tile).toHaveAttribute("title", "Ciemny blond");
      expect(
        (
          tile.querySelector("span[aria-hidden]") as HTMLElement
        ).style.getPropertyValue("--swatch"),
      ).toBe("#B98F55");
    });

    it("hands on the avatar with that colour", () => {
      const onChange = setup("hair");

      fireEvent.click(screen.getByRole("radio", { name: "Siwy" }));

      expect(onChange).toHaveBeenCalledWith({
        ...FIGURE,
        colors: { ...FIGURE.colors, hair: "grey" },
      });
    });
  });

  describe("given a tab with more than one colour", () => {
    it("shows the row's name above the dots and names the group by it", () => {
      renderWithI18n(
        <AvatarSwatchChoice
          slot="collar"
          config={FIGURE}
          isNamed
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByText("Kolor kołnierzyka")).toBeVisible();
      expect(
        screen.getByRole("radiogroup", { name: "Kolor kołnierzyka" }),
      ).toBeTruthy();
    });
  });

  describe("given a colour the preset does not set", () => {
    it("starts with no colour of its own, chosen until a swatch is", () => {
      setup("trim");

      const own = screen.getAllByRole("radio")[0];

      expect(own).toHaveAccessibleName("Bez własnego koloru");
      expect(own).toHaveAttribute("aria-checked", "true");
    });

    it("takes a chosen colour back out", () => {
      const onChange = setup("trim", {
        ...FIGURE,
        colors: { ...FIGURE.colors, trim: "gold" },
      });

      fireEvent.click(
        screen.getByRole("radio", { name: "Bez własnego koloru" }),
      );

      expect(onChange.mock.calls[0][0].colors).not.toHaveProperty("trim");
    });
  });
});
