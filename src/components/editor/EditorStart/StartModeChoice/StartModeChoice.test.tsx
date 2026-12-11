import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { StartMode } from "../EditorStart.types";
import { StartModeChoice } from "./StartModeChoice";

const NAMES = [
  "Samodzielnie",
  "Z pomocą AI",
  "Z innego quizu",
  "Z pliku szkicu",
];

const renderChoice = (mode?: StartMode) => {
  const onChange = vi.fn();

  renderWithI18n(<StartModeChoice mode={mode} onChange={onChange} />);

  return onChange;
};

describe("<StartModeChoice />", () => {
  describe("given no way chosen yet", () => {
    it("offers the four ways as one group of radios, none checked", () => {
      renderChoice();

      expect(
        screen.getByRole("group", { name: "Jak chcesz zacząć?" }),
      ).toBeInTheDocument();

      const radios = screen.getAllByRole<HTMLInputElement>("radio");

      expect(radios).toHaveLength(4);
      for (const [index, name] of NAMES.entries()) {
        expect(radios[index]).toHaveAccessibleName(new RegExp(`^${name}`));
        expect(radios[index]).not.toBeChecked();
      }
      expect(new Set(radios.map(({ name }) => name)).size).toBe(1);
    });
  });

  describe("given a chosen way", () => {
    it("checks only its radio", () => {
      renderChoice("copy");

      expect(
        screen.getByRole("radio", { name: /^Z innego quizu/ }),
      ).toBeChecked();
      expect(
        screen.getByRole("radio", { name: /^Samodzielnie/ }),
      ).not.toBeChecked();
      expect(screen.getByRole("radio", { name: /^Z pliku/ })).not.toBeChecked();
    });
  });

  describe("when a card is chosen", () => {
    it("reports its mode", () => {
      const onChange = renderChoice();

      fireEvent.click(screen.getByRole("radio", { name: /^Z pliku/ }));

      expect(onChange).toHaveBeenCalledWith("file");
    });
  });
});
