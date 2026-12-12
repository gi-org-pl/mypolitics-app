import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationAvatarDrawing } from "./OrientationAvatarDrawing";
import type { OrientationAvatarDrawingProps } from "./OrientationAvatarDrawing.types";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const renderDrawing = (props: Partial<OrientationAvatarDrawingProps> = {}) => {
  const onChange = vi.fn();
  const openGlossary = vi.fn();

  renderWithI18n(
    <GlossaryContext value={openGlossary}>
      <OrientationAvatarDrawing
        name="Niskie podatki"
        avatar={FIGURE}
        color="#4c75b2"
        usedSymbols={[]}
        onChange={onChange}
        {...props}
      />
    </GlossaryContext>,
  );

  return { onChange, openGlossary };
};

const symbolGrid = () => screen.getByRole("group", { name: "Symbole" });

describe("<OrientationAvatarDrawing />", () => {
  describe("given a figure", () => {
    it("shows the look of its parts, then the 64 symbols under Symbol", () => {
      renderDrawing();

      expect(screen.getByText("Wygląd postaci")).toBeInTheDocument();
      expect(screen.getByText("64")).toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj symbolu" }),
      ).toBeInTheDocument();
    });

    it("opens the glossary on Symbol", () => {
      const { openGlossary } = renderDrawing();

      fireEvent.click(screen.getByRole("button", { name: "Symbol" }));

      expect(openGlossary).toHaveBeenCalledWith("symbol");
    });
  });

  describe("given a symbol never chosen", () => {
    it("shows the best match for the name as the chosen one", () => {
      renderDrawing();

      expect(
        within(symbolGrid()).getByRole("button", { name: "moneta" }),
      ).toHaveAttribute("aria-pressed", "true");
    });

    it("keeps it unchosen when the look of the parts changes", () => {
      const { onChange } = renderDrawing();

      fireEvent.click(screen.getByRole("button", { name: /Losuj/ }));

      expect(onChange.mock.calls[0][0]).toMatchObject({
        style: "01",
        symbol: "",
      });
    });
  });

  describe("when a symbol is chosen", () => {
    it("keeps the symbol chosen", () => {
      const { onChange } = renderDrawing();

      fireEvent.click(
        within(symbolGrid()).getByRole("button", { name: "róża" }),
      );

      expect(onChange).toHaveBeenCalledWith({ ...FIGURE, symbol: "rose" });
    });
  });

  describe("given symbols of the other orientations", () => {
    it("marks them", () => {
      renderDrawing({ usedSymbols: ["rose"] });

      expect(
        within(symbolGrid()).getByRole("button", {
          name: "róża (ma go inna orientacja)",
        }),
      ).toBeInTheDocument();
    });
  });
});
