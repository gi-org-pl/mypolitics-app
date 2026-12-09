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
        avatar={FIGURE}
        onChange={onChange}
        {...props}
      />
    </GlossaryContext>,
  );

  return { onChange, openGlossary };
};

const symbolGrid = () => screen.getByRole("group", { name: "Symbole" });

describe("<OrientationAvatarSection />", () => {
  describe("given an avatar of style 01", () => {
    it("shows the style tiles, the preview, the look of the figure and the symbols", () => {
      renderSection();

      expect(
        screen.getByRole("region", { name: "Awatar" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("radiogroup", { name: "Awatar" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "Postać" })).toBeChecked();
      expect(
        screen.getByRole("img", { name: "Podgląd awatara" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Wygląd postaci")).toBeInTheDocument();
      expect(screen.getByText("64")).toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj symbolu" }),
      ).toBeInTheDocument();
    });

    it("opens the glossary on Awatar and on Symbol", () => {
      const { openGlossary } = renderSection();

      fireEvent.click(screen.getByRole("button", { name: "Awatar" }));
      fireEvent.click(screen.getByRole("button", { name: "Symbol" }));

      expect(openGlossary).toHaveBeenNthCalledWith(1, "avatar");
      expect(openGlossary).toHaveBeenNthCalledWith(2, "symbol");
    });
  });

  describe("given the emblem (05)", () => {
    it("shows no look of the figure", () => {
      renderSection({ avatar: { ...FIGURE, style: "05" } });

      expect(screen.queryByText("Wygląd postaci")).not.toBeInTheDocument();
    });
  });

  describe("given a symbol never chosen", () => {
    it("shows the best match for the name as the chosen one", () => {
      renderSection();

      expect(
        within(symbolGrid()).getByRole("button", { name: "moneta" }),
      ).toHaveAttribute("aria-pressed", "true");
    });

    it("keeps it unchosen when the style or the look changes", () => {
      const { onChange } = renderSection();

      fireEvent.click(screen.getByRole("radio", { name: "Sylwetka" }));
      fireEvent.click(screen.getByRole("button", { name: /Losuj/ }));

      expect(onChange).toHaveBeenNthCalledWith(1, {
        ...FIGURE,
        style: "04",
      });
      expect(onChange.mock.calls[1][0]).toMatchObject({
        style: "01",
        symbol: "",
      });
    });
  });

  describe("when a symbol is chosen", () => {
    it("keeps the symbol chosen", () => {
      const { onChange } = renderSection();

      fireEvent.click(
        within(symbolGrid()).getByRole("button", { name: "róża" }),
      );

      expect(onChange).toHaveBeenCalledWith({ ...FIGURE, symbol: "rose" });
    });
  });

  describe("given symbols of the other orientations", () => {
    it("marks them", () => {
      renderSection({ usedSymbols: ["rose"] });

      expect(
        within(symbolGrid()).getByRole("button", {
          name: "róża (ma go inna orientacja)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given an orientation without a name yet", () => {
    it("previews it under a stand-in name", () => {
      renderSection({ name: " " });

      expect(screen.getAllByText("Nazwa orientacji").length).toBeGreaterThan(0);
    });
  });
});
