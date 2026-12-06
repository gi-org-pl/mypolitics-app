import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { WeightMenu } from "./WeightMenu";

describe("<WeightMenu />", () => {
  describe("given a weight", () => {
    it("shows it on a closed pill", () => {
      renderWithI18n(<WeightMenu value={2} onChange={vi.fn()} />);

      expect(
        screen
          .getByRole("button", { name: "Waga odpowiedzi: ×2" })
          .getAttribute("aria-expanded"),
      ).toBe("false");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when the pill is pressed", () => {
    it("opens the four weights with the current one checked and focused first", () => {
      renderWithI18n(<WeightMenu value={2} onChange={vi.fn()} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Waga odpowiedzi: ×2" }),
      );

      const options = screen.getAllByRole("menuitemradio");

      expect(options.map((option) => option.textContent)).toEqual([
        "×1",
        "×2",
        "×3",
        "×4",
      ]);
      expect(options[1].getAttribute("aria-checked")).toBe("true");
      expect(document.activeElement).toBe(options[0]);
    });
  });

  describe("when a weight is picked", () => {
    it("calls onChange, closes and gives the focus back to the pill", () => {
      const onChange = vi.fn();

      renderWithI18n(<WeightMenu value={1} onChange={onChange} />);
      const pill = screen.getByRole("button", { name: "Waga odpowiedzi: ×1" });

      fireEvent.click(pill);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "×4" }));

      expect(onChange).toHaveBeenCalledWith(4);
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(pill);
    });
  });

  describe("when Escape is pressed or the page is pressed outside", () => {
    it("closes", () => {
      renderWithI18n(<WeightMenu value={1} onChange={vi.fn()} />);
      const pill = screen.getByRole("button", { name: "Waga odpowiedzi: ×1" });

      fireEvent.click(pill);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(pill);

      fireEvent.click(pill);
      fireEvent.mouseDown(document.body);
      expect(screen.queryByRole("menu")).toBeNull();
    });

    it("ignores other keys and presses inside the menu", () => {
      renderWithI18n(<WeightMenu value={1} onChange={vi.fn()} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Waga odpowiedzi: ×1" }),
      );
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Enter" });
      fireEvent.mouseDown(screen.getByRole("menu"));

      expect(screen.getByRole("menu")).toBeTruthy();
    });
  });

  describe("given an imported weight outside the presets", () => {
    it("shows it as it is, with no preset checked", () => {
      renderWithI18n(<WeightMenu value={6} onChange={vi.fn()} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Waga odpowiedzi: ×6" }),
      );

      expect(
        screen
          .getAllByRole("menuitemradio")
          .every((option) => option.getAttribute("aria-checked") === "false"),
      ).toBe(true);
    });
  });

  describe("when it opens", () => {
    it("turns its chevron and pops the menu in from its top right corner", () => {
      renderWithI18n(<WeightMenu value={2} onChange={vi.fn()} />);
      const pill = screen.getByRole("button", { name: "Waga odpowiedzi: ×2" });

      fireEvent.click(pill);

      expect(pill.querySelector(".rotate-180")).toBeTruthy();
      expect(screen.getByRole("menu").className).toContain("starting:scale-95");
      expect(screen.getByRole("menu").className).toContain("origin-top-right");
    });
  });
});
