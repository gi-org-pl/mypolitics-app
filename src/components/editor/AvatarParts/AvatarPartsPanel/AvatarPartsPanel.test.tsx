import { msg } from "@lingui/core/macro";
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarPartsPanel } from "./AvatarPartsPanel";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("<AvatarPartsPanel />", () => {
  describe("given a tab with parts and colours", () => {
    it("is the panel of its tab, with the parts first and the colours last", () => {
      renderWithI18n(
        <AvatarPartsPanel
          tab={{
            id: "hair",
            label: msg`Włosy`,
            parts: ["hair"],
            colors: ["hair"],
          }}
          tabValue="avatar-part-hair"
          config={FIGURE}
          onChange={vi.fn()}
        />,
      );

      const panel = screen.getByRole("tabpanel");

      expect(panel).toHaveAttribute("id", "panel-avatar-part-hair");
      expect(panel).toHaveAttribute("aria-labelledby", "tab-avatar-part-hair");
      expect(
        screen
          .getAllByRole("radiogroup")
          .map((group) => group.getAttribute("aria-label")),
      ).toEqual(["Fryzura", "Kolor włosów"]);
    });
  });
});
