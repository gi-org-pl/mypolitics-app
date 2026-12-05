import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarPartChoice } from "./AvatarPartChoice";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const setup = (slot: string, config: AvatarConfig = FIGURE) => {
  const onChange = vi.fn();

  renderWithI18n(
    <AvatarPartChoice
      slot={slot}
      config={config}
      color="#2a9d8f"
      onChange={onChange}
    />,
  );

  return onChange;
};
const names = () =>
  screen.getAllByRole("radio").map((radio) => radio.getAttribute("aria-label"));
const checked = () =>
  screen
    .getAllByRole("radio")
    .filter((radio) => radio.getAttribute("aria-checked") === "true");

describe("<AvatarPartChoice />", () => {
  describe("given a part", () => {
    it("names the row and offers each option as a real avatar thumbnail, the chosen one ringed", async () => {
      setup("face");

      expect(
        screen.getByRole("radiogroup", { name: "Kształt twarzy" }),
      ).toBeTruthy();
      expect(names()).toEqual(["Owalna", "Kwadratowa", "Okrągła", "Pociągła"]);

      const oval = screen.getByRole("radio", { name: "Owalna" });

      expect(oval).toHaveAttribute("aria-checked", "true");
      expect(oval.closest("label")?.className).toContain("border-2");
      expect(oval.closest("label")).toHaveAttribute("title", "Owalna");
      for (const avatar of screen.getAllByTestId("avatar-renderer")) {
        expect(avatar).toHaveClass("size-12");
      }
      await waitFor(() =>
        expect(
          screen
            .getAllByTestId("avatar-renderer")
            .every((avatar) => avatar.querySelector("img") !== null),
        ).toBe(true),
      );
    });

    it("hands on the avatar with that part", () => {
      const onChange = setup("face");

      fireEvent.click(screen.getByRole("radio", { name: "Okrągła" }));

      expect(onChange).toHaveBeenCalledWith({
        ...FIGURE,
        parts: { ...FIGURE.parts, face: "round" },
      });
    });
  });

  describe("given a part that may be left out", () => {
    it("offers none first and chooses it when the avatar has none", () => {
      setup("glasses");

      expect(names()).toEqual(["Brak", "Prostokątne", "Okrągłe"]);
      expect(screen.getByRole("radio", { name: "Brak" })).toHaveAttribute(
        "aria-checked",
        "true",
      );
    });

    it("leaves the part out when none is chosen", () => {
      const onChange = setup("facialHair");

      fireEvent.click(screen.getByRole("radio", { name: "Brak" }));

      expect(onChange.mock.calls[0][0].parts).not.toHaveProperty("facialHair");
    });
  });

  describe("given a part the avatar does not set", () => {
    it("marks the preset's part as chosen", () => {
      setup("face", { ...FIGURE, parts: {} });

      expect(screen.getByRole("radio", { name: "Owalna" })).toHaveAttribute(
        "aria-checked",
        "true",
      );
    });
  });

  describe("given a part the preset has none of", () => {
    it("marks nothing as chosen", () => {
      setup("hairFront");

      expect(checked()).toHaveLength(0);
    });
  });
});
