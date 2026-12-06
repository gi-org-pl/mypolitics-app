import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ColorChoice } from "./ColorChoice";

const renderChoice = (
  props: Partial<Parameters<typeof ColorChoice>[0]> = {},
) => {
  const onPick = vi.fn();
  const onClose = vi.fn();

  renderWithI18n(
    <ColorChoice
      menuId="colors"
      menuRef={createRef<HTMLDivElement>()}
      onPick={onPick}
      onClose={onClose}
      {...props}
    />,
  );

  return { onPick, onClose };
};

describe("<ColorChoice />", () => {
  describe("given the popover", () => {
    it("offers every colour of the palette by its name, with no cross", () => {
      renderChoice();

      expect(screen.getByRole("menu", { name: "Kolor" })).toBeInTheDocument();
      expect(screen.getAllByRole("menuitemradio")).toHaveLength(45);
      expect(
        screen.getByRole("menuitemradio", { name: "Jasny czerwony" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
    });

    it("marks the current colour and gives it the focus", () => {
      renderChoice({ selectedId: 22 });
      const current = screen.getByRole("menuitemradio", { name: "Niebieski" });

      expect(current).toHaveAttribute("aria-checked", "true");
      expect(current).toHaveFocus();
    });

    it("focuses the first colour when the current one is not in the palette", () => {
      renderChoice();

      expect(screen.getAllByRole("menuitemradio")[0]).toHaveFocus();
    });
  });

  describe("given a title", () => {
    it("heads and names the menu with it instead of Kolor", () => {
      renderChoice({ title: "Kolor ćwiartki: lewa góra" });

      expect(
        screen.getByRole("menu", { name: "Kolor ćwiartki: lewa góra" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Kolor ćwiartki: lewa góra")).toBeInTheDocument();
      expect(screen.queryByRole("menu", { name: "Kolor" })).toBeNull();
    });

    it("heads the sheet with it too", () => {
      renderChoice({ title: "Kolor ćwiartki: lewy dół", variant: "sheet" });

      expect(
        screen.getByRole("menu", { name: "Kolor ćwiartki: lewy dół" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Kolor ćwiartki: lewy dół")).toBeInTheDocument();
    });
  });

  describe("given the alignment of the popover", () => {
    it("opens from the left edge of its anchor by default", () => {
      renderChoice();

      expect(screen.getByRole("menu")).toHaveClass("left-0", "origin-top-left");
      expect(screen.getByRole("menu")).not.toHaveClass("right-0");
    });

    it("opens from the right edge when it is end", () => {
      renderChoice({ align: "end" });

      expect(screen.getByRole("menu")).toHaveClass(
        "right-0",
        "origin-top-right",
      );
      expect(screen.getByRole("menu")).not.toHaveClass("left-0");
    });
  });

  describe("when a colour is clicked", () => {
    it("picks its palette id", () => {
      const { onPick } = renderChoice();

      fireEvent.click(screen.getByRole("menuitemradio", { name: "Morski" }));

      expect(onPick).toHaveBeenCalledWith(20);
    });
  });

  describe("given the sheet", () => {
    it("closes with its cross", () => {
      const { onClose } = renderChoice({ variant: "sheet" });

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
