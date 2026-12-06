import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarPartsHead } from "./AvatarPartsHead";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  parts: { ...AVATAR_PRESETS.m.parts, glasses: "round" },
  colors: { ...AVATAR_PRESETS.m.colors },
};

const setup = () => {
  const onChange = vi.fn();

  renderWithI18n(
    <AvatarPartsHead headingId="parts" config={FIGURE} onChange={onChange} />,
  );

  return onChange;
};

describe("<AvatarPartsHead />", () => {
  describe("given an avatar", () => {
    it("shows the name with its id, M / K with the preset chosen, and Losuj", () => {
      setup();

      expect(screen.getByText("Wygląd postaci")).toHaveAttribute("id", "parts");
      expect(
        screen.getByRole("radiogroup", { name: "Postać jako" }),
      ).toBeTruthy();
      expect(screen.getByRole("radio", { name: "mężczyzna" })).toHaveAttribute(
        "aria-checked",
        "true",
      );
      expect(screen.getByRole("button", { name: "Losuj" })).toBeTruthy();
    });
  });

  describe("when K is chosen", () => {
    it("applies the K preset's parts and colours, keeping the style and the symbol", () => {
      const onChange = setup();

      fireEvent.click(screen.getByRole("radio", { name: "kobieta" }));

      expect(onChange).toHaveBeenCalledWith({
        ...FIGURE,
        preset: "f",
        parts: AVATAR_PRESETS.f.parts,
        colors: AVATAR_PRESETS.f.colors,
      });
    });
  });

  describe("when Losuj is pressed", () => {
    it("hands on random parts and colours of the same style, preset and symbol", () => {
      const onChange = setup();

      fireEvent.click(screen.getByRole("button", { name: "Losuj" }));

      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          style: "01",
          preset: "m",
          symbol: "bicycle",
        }),
      );
      expect(onChange.mock.calls[0][0].colors).toHaveProperty("skin");
    });
  });
});
