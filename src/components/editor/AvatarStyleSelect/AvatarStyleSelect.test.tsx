import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarStyle } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarStyleSelect } from "./AvatarStyleSelect";

const PODATKI: AvatarConfig = {
  style: "05",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const setup = (style: AvatarStyle = "05") => {
  const onChange = vi.fn();

  renderWithI18n(
    <>
      <span id="avatar-name">Awatar</span>
      <AvatarStyleSelect
        labelledBy="avatar-name"
        config={{ ...PODATKI, style }}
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
  describe("given an orientation's avatar", () => {
    it("shows a named tile per style with the avatar drawn in that style", async () => {
      setup();

      expect(screen.getByRole("radiogroup", { name: "Awatar" })).toBeTruthy();
      expect(
        screen.getAllByRole("radio").map((radio) => radio.textContent),
      ).toEqual(["", "", ""]);
      for (const [name, style] of [
        ["Postać", "01"],
        ["Sylwetka", "04"],
        ["Emblemat", "05"],
      ]) {
        const avatar = tileOf(name).querySelector(
          "[data-testid=avatar-renderer]",
        );

        expect(avatar).toHaveClass("size-12");
        await waitFor(() =>
          expect(
            decodeURIComponent(
              avatar?.querySelector("img")?.getAttribute("src") ?? "",
            ),
          ).toContain(
            style === "05" ? 'fill="#dbe3f0"' : 'fill="#4c75b2"/><g clip-path',
          ),
        );
      }
    });
  });

  describe("given the chosen style", () => {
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

      await waitFor(() => expect(onChange).toHaveBeenCalledWith("05"));
      await userEvent.keyboard("{/ArrowRight}");
    });
  });

  describe("when a tile is pressed", () => {
    it("hands its style on", () => {
      const onChange = setup("05");

      fireEvent.click(screen.getByRole("radio", { name: "Postać" }));

      expect(onChange).toHaveBeenCalledWith("01");
    });
  });
});
