import { RadioGroup } from "@gi-org-pl/athena";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { PartThumbnail } from "./PartThumbnail";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const renderThumbnail = (isChosen: boolean) =>
  render(
    <RadioGroup aria-label="Kształt twarzy" value={isChosen ? "long" : ""}>
      <PartThumbnail
        part="long"
        name="Pociągła"
        avatar={{ ...FIGURE, parts: { ...FIGURE.parts, face: "long" } }}
        color="#2a9d8f"
        isChosen={isChosen}
      />
    </RadioGroup>,
  );

describe("<PartThumbnail />", () => {
  describe("given an option", () => {
    it("is a radio named by the option, in a ring with the avatar at 48 px", () => {
      renderThumbnail(false);

      const radio = screen.getByRole("radio", { name: "Pociągła" });
      const thumbnail = radio.closest("label") as HTMLLabelElement;

      expect(thumbnail).toHaveAttribute("title", "Pociągła");
      expect(thumbnail.className).toContain("border-gi-dark-ash");
      expect(screen.getByTestId("avatar-renderer")).toHaveClass("size-12");
    });
  });

  describe("given the chosen option", () => {
    it("has the dark 2 px ring", () => {
      renderThumbnail(true);

      expect(
        screen.getByRole("radio", { name: "Pociągła" }).closest("label")
          ?.className,
      ).toContain("border-2 border-gi-primary");
    });
  });
});
