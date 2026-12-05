import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PART_SLOTS } from "@/constants/avatar/avatarParts";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPreset, AvatarStyle } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarParts } from "./AvatarParts";

const avatarOf = (
  style: AvatarStyle,
  preset: AvatarPreset = "m",
  parts: Record<string, string> = {},
): AvatarConfig => ({
  style,
  symbol: "bicycle",
  preset,
  parts: { ...AVATAR_PRESETS[preset].parts, ...parts },
  colors: { ...AVATAR_PRESETS[preset].colors },
});

const setup = (config: AvatarConfig) => {
  const onChange = vi.fn();
  const view = renderWithI18n(
    <AvatarParts config={config} color="#2a9d8f" onChange={onChange} />,
  );

  return { ...view, onChange };
};
const tabNames = () => screen.getAllByRole("tab").map((tab) => tab.textContent);
const radiosOf = (group: string) =>
  Array.from(
    screen
      .getByRole("radiogroup", { name: group })
      .querySelectorAll("[role=radio]"),
  );

describe("<AvatarParts />", () => {
  describe("given a figure (01)", () => {
    it("Every part of the library is reachable", () => {
      // Every optional part and every colour chosen, so that every row of
      // every tab is offered.
      for (const preset of ["m", "f"] as const) {
        const { unmount } = setup(
          avatarOf("01", preset, {
            glasses: "rect",
            earrings: "stud",
            neck: "tie",
            top: "suit",
            facialHair: "beard",
          }),
        );
        const groups = new Map<string, number>();

        for (const tab of screen.getAllByRole("tab")) {
          fireEvent.click(tab);
          for (const group of screen.getAllByRole("radiogroup")) {
            groups.set(
              group.getAttribute("aria-label") ?? "",
              group.querySelectorAll("[role=radio]").length,
            );
          }
        }
        const parts = Object.values(AVATAR_PART_SLOTS)
          .filter(({ presets }) => presets.includes(preset))
          .map(({ options, optional }) => options.length + (optional ? 1 : 0));

        expect([...groups.values()]).toEqual(expect.arrayContaining(parts));
        expect(
          [...groups.values()].reduce((sum, count) => sum + count, 0),
        ).toBeGreaterThanOrEqual(
          parts.reduce((sum, count) => sum + count, 0) +
            Object.keys(AVATAR_COLOR_SLOTS.skin.swatches).length,
        );
        unmount();
      }
    });

    it("offers the eight tabs for M and every tab but facial hair for K", () => {
      const { unmount } = setup(avatarOf("01"));

      expect(tabNames()).toEqual([
        "Twarz",
        "Skóra",
        "Włosy",
        "Zarost",
        "Okulary",
        "Kolczyki",
        "Ubranie",
        "Szyja",
      ]);
      unmount();
      setup(avatarOf("01", "f"));

      expect(tabNames()).not.toContain("Zarost");
    });

    it("shows the face first, and another tab's rows when it is chosen", () => {
      setup(avatarOf("01"));

      expect(radiosOf("Kształt twarzy")).toHaveLength(4);
      expect(radiosOf("Usta")).toHaveLength(3);

      const hair = screen.getByRole("tab", { name: "Włosy" });

      fireEvent.click(hair);

      expect(radiosOf("Fryzura")).toHaveLength(7);
      expect(radiosOf("Kolor włosów")).toHaveLength(8);
      expect(screen.queryByRole("radiogroup", { name: "Usta" })).toBeNull();
    });

    it("hands on the avatar with the chosen part", () => {
      const { onChange } = setup(avatarOf("01"));

      fireEvent.click(screen.getByRole("radio", { name: "Pociągła" }));

      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          parts: expect.objectContaining({ face: "long" }),
        }),
      );
    });
  });

  describe("given a tab with more than one colour", () => {
    it("names each colour row above its dots", () => {
      setup(avatarOf("01", "m", { top: "suit" }));
      fireEvent.click(screen.getByRole("tab", { name: "Ubranie" }));

      expect(screen.getByText("Kolor ubrania")).toBeVisible();
      expect(screen.getByText("Kolor pod spodem")).toBeVisible();
    });
  });

  describe("given a silhouette (04)", () => {
    it("offers the face, the hair and, for M, facial hair - no colours", () => {
      const { unmount } = setup(avatarOf("04"));

      expect(tabNames()).toEqual(["Twarz", "Włosy", "Zarost"]);
      expect(screen.queryByRole("radiogroup", { name: "Usta" })).toBeNull();
      unmount();
      setup(avatarOf("04", "f"));

      expect(tabNames()).toEqual(["Twarz", "Włosy"]);
    });
  });

  describe("given an emblem (05)", () => {
    it("Style 05 shows no parts", () => {
      const { container } = setup(avatarOf("05"));

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a tab that goes away", () => {
    it("falls back to the first tab", () => {
      const { rerender } = renderWithI18n(
        <AvatarParts config={avatarOf("01")} onChange={vi.fn()} />,
      );
      const facialHair = screen.getByRole("tab", { name: "Zarost" });

      fireEvent.click(facialHair);
      rerender(
        <I18nProvider i18n={i18n}>
          <AvatarParts config={avatarOf("01", "f")} onChange={vi.fn()} />
        </I18nProvider>,
      );

      expect(
        screen
          .getByRole("tab", { name: "Twarz" })
          .getAttribute("aria-selected"),
      ).toBe("true");
      expect(radiosOf("Kształt twarzy")).toHaveLength(4);
    });
  });
});
