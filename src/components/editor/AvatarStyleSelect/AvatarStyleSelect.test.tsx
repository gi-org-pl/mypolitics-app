import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarStyleSelect } from "./AvatarStyleSelect";
import type { AvatarStyleChoice } from "./AvatarStyleSelect.types";

const PODATKI: AvatarConfig = {
  style: "01",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const CHOICES: AvatarStyleChoice[] = [
  {
    value: "01",
    label: "Postać",
    look: { avatar: { kind: "drawing", config: PODATKI } },
  },
  {
    value: "04",
    label: "Sylwetka",
    look: { avatar: { kind: "drawing", config: { ...PODATKI, style: "04" } } },
  },
  {
    value: "icon",
    label: "Ikona",
    look: { imageUrl: toOrientationIconUrl("fa-coins", "#4c75b2") },
  },
];

const setup = (value = "01") => {
  const onChange = vi.fn();

  renderWithI18n(
    <>
      <span id="avatar-name">Awatar</span>
      <AvatarStyleSelect
        labelledBy="avatar-name"
        choices={CHOICES}
        value={value}
        color="#4c75b2"
        onChange={onChange}
      />
    </>,
  );

  return onChange;
};
const tileOf = (name: string) =>
  screen.getByRole("radio", { name }).closest("label") as HTMLLabelElement;

describe("<AvatarStyleSelect />", () => {
  describe("given the choices of an orientation's look", () => {
    it("shows a named tile per choice with the orientation drawn as that choice draws it", () => {
      setup();

      expect(screen.getByRole("radiogroup", { name: "Awatar" })).toBeTruthy();
      expect(
        screen.getAllByRole("radio").map((radio) => radio.textContent),
      ).toEqual(["", "", ""]);
      expect(
        tileOf("Postać").querySelector("[data-testid=avatar-renderer]"),
      ).toBeTruthy();
      expect(
        tileOf("Ikona")
          .querySelector("[data-testid=orientation-avatar] img")
          ?.getAttribute("src"),
      ).toBe(CHOICES[2].look.imageUrl);
    });
  });

  describe("given the chosen tile", () => {
    it("The selected tile is marked and keyboard-selectable", async () => {
      const onChange = setup("04");
      const chosen = screen.getByRole("radio", { name: "Sylwetka" });

      expect(chosen.getAttribute("aria-checked")).toBe("true");
      expect(tileOf("Sylwetka").className).toContain("border-gi-primary");
      expect(tileOf("Postać").className).not.toContain("border-gi-primary");

      await userEvent.tab();
      expect(chosen).toHaveFocus();
      // Held down: the radio group checks the radio the arrow moves to.
      await userEvent.keyboard("{ArrowRight>}");

      await waitFor(() => expect(onChange).toHaveBeenCalledWith("icon"));
      await userEvent.keyboard("{/ArrowRight}");
    });
  });

  describe("when a tile is pressed", () => {
    it("hands its choice on", () => {
      const onChange = setup("icon");

      fireEvent.click(screen.getByRole("radio", { name: "Postać" }));

      expect(onChange).toHaveBeenCalledWith("01");
    });
  });
});
