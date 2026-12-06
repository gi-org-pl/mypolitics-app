import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AvatarPreview } from "./AvatarPreview";

const { config, disc } = AVATAR_IDENTITIES[0];

const renderPreview = () =>
  renderWithI18n(
    <AvatarPreview
      config={config}
      color={disc}
      name="Międzynarodowy socjalista"
    />,
  );

describe("<AvatarPreview />", () => {
  describe("given an orientation's avatar", () => {
    it("is one picture named as the preview", () => {
      renderPreview();

      expect(screen.getByRole("img", { name: "Podgląd awatara" })).toBeTruthy();
    });

    it("draws it at 96, 48 and 32 px", () => {
      renderPreview();

      const sizes = screen
        .getAllByTestId("avatar-renderer")
        .map((avatar) => avatar.className.match(/size-\S+/)?.[0]);

      expect(sizes.slice(0, 3)).toEqual(["size-24", "size-12", "size-8"]);
      expect(screen.getByText("96")).toBeTruthy();
      expect(screen.getByText("48")).toBeTruthy();
      expect(screen.getByText("32")).toBeTruthy();
    });

    it("Uses the real result components where they exist", () => {
      renderPreview();

      const ring = screen.getByTestId("results-header-avatar");
      const marker = screen.getByTestId("nolan-chart-comparison-image");
      const cap = screen.getByTestId("universal-axis-cap-start");

      for (const place of [ring, marker, cap]) {
        expect(within(place).getByTestId("avatar-renderer")).toHaveStyle({
          "--avatar-disc": disc,
        });
      }
      expect(screen.getByTestId("results-header-ring-arc")).toBeTruthy();
      expect(screen.getByTestId("nolan-chart-map")).toBeTruthy();
      expect(screen.getAllByText("Międzynarodowy socjalista")).toHaveLength(2);
      expect(screen.getByText("72%")).toBeTruthy();
    });
  });
});
