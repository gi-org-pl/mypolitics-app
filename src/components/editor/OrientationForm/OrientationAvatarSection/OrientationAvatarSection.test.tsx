import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationAvatarSection } from "./OrientationAvatarSection";
import type { OrientationAvatarSectionProps } from "./OrientationAvatarSection.types";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const renderSection = (props: Partial<OrientationAvatarSectionProps> = {}) => {
  const onChange = vi.fn();
  const openGlossary = vi.fn();

  renderWithI18n(
    <GlossaryContext value={openGlossary}>
      <OrientationAvatarSection
        idPrefix="form"
        name="Niskie podatki"
        color={22}
        look={{ look: "avatar", avatar: FIGURE, icon: "" }}
        onChange={onChange}
        {...props}
      />
    </GlossaryContext>,
  );

  return { onChange, openGlossary };
};

const radioNames = () =>
  within(screen.getByRole("radiogroup", { name: "Awatar" }))
    .getAllByRole("radio")
    .map((radio) => radio.closest("label")?.textContent);

const previewImage = () =>
  screen
    .getByRole("img", { name: "Podgląd awatara" })
    .querySelector("img")
    ?.getAttribute("src") ?? "";

describe("<OrientationAvatarSection />", () => {
  describe("given an avatar of style 01", () => {
    it("shows the tiles of the look, the preview, and the figure's parts and symbols", () => {
      renderSection();

      expect(
        screen.getByRole("region", { name: "Awatar" }),
      ).toBeInTheDocument();
      expect(radioNames()).toEqual(["Postać", "Sylwetka", "Ikona"]);
      expect(screen.getByRole("radio", { name: "Postać" })).toBeChecked();
      expect(
        screen.getByRole("img", { name: "Podgląd awatara" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Wygląd postaci")).toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj symbolu" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("searchbox", { name: "Szukaj ikony" }),
      ).not.toBeInTheDocument();
    });

    it("opens the glossary on Awatar", () => {
      const { openGlossary } = renderSection();

      fireEvent.click(screen.getByRole("button", { name: "Awatar" }));

      expect(openGlossary).toHaveBeenCalledWith("avatar");
    });
  });

  describe("given an icon", () => {
    it("shows the icon picker in place of the figure's parts, and previews the icon on the orientation's colour", () => {
      renderSection({
        look: { look: "icon", avatar: FIGURE, icon: "fa-dove" },
      });

      expect(screen.getByRole("radio", { name: "Ikona" })).toBeChecked();
      expect(screen.queryByText("Wygląd postaci")).not.toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj ikony" }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("group", { name: "Ikony" })).getByRole(
          "button",
          { name: "gołąb" },
        ),
      ).toHaveAttribute("aria-pressed", "true");
      expect(previewImage()).toMatch(/^data:image\/svg\+xml,/);
    });

    it("shows the best match for the name as chosen while none is chosen", () => {
      renderSection({ look: { look: "icon", avatar: FIGURE, icon: "" } });

      expect(
        within(screen.getByRole("group", { name: "Ikony" })).getByRole(
          "button",
          { name: "monety" },
        ),
      ).toHaveAttribute("aria-pressed", "true");
    });

    it("passes a chosen icon on", () => {
      const { onChange } = renderSection({
        look: { look: "icon", avatar: FIGURE, icon: "fa-dove" },
      });

      fireEvent.click(
        within(screen.getByRole("group", { name: "Ikony" })).getByRole(
          "button",
          { name: "monety" },
        ),
      );

      expect(onChange).toHaveBeenCalledWith("icon", "fa-coins");
    });
  });

  describe("when another tile is chosen", () => {
    it("switches to the icon, keeping the avatar", () => {
      const { onChange } = renderSection();

      fireEvent.click(screen.getByRole("radio", { name: "Ikona" }));

      expect(onChange.mock.calls).toEqual([["look", "icon"]]);
    });

    it("switches to the figure in the style of the tile", () => {
      const { onChange } = renderSection({
        look: { look: "icon", avatar: FIGURE, icon: "fa-dove" },
      });

      fireEvent.click(screen.getByRole("radio", { name: "Sylwetka" }));

      expect(onChange.mock.calls).toEqual([
        ["look", "avatar"],
        ["avatar", { ...FIGURE, style: "04" }],
      ]);
    });
  });

  describe("given an orientation that came with its own image", () => {
    it("has a tile for the image, chosen, and previews the image", () => {
      renderSection({
        look: {
          look: "own",
          avatar: FIGURE,
          icon: "",
          own: { kind: "image", address: "https://example.org/logo.png" },
        },
      });

      expect(radioNames()).toEqual(["Postać", "Sylwetka", "Ikona", "Obraz"]);
      expect(screen.getByRole("radio", { name: "Obraz" })).toBeChecked();
      expect(previewImage()).toBe("https://example.org/logo.png");
      expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    });
  });

  describe("given an orientation without a name yet", () => {
    it("previews it under a stand-in name", () => {
      renderSection({ name: " " });

      expect(screen.getAllByText("Nazwa orientacji").length).toBeGreaterThan(0);
    });
  });
});
