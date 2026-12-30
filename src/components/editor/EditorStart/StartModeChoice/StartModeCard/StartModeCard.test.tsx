import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartModeCard } from "./StartModeCard";
import type { StartModeCardProps } from "./StartModeCard.types";

const renderCard = (props: Partial<StartModeCardProps> = {}) => {
  const onSelect = vi.fn();

  renderWithI18n(
    <StartModeCard
      mode="blank"
      groupName="ways"
      isChecked={false}
      onSelect={onSelect}
      {...props}
    />,
  );

  return onSelect;
};

describe("<StartModeCard />", () => {
  describe.each([
    [
      "blank",
      "Samodzielnie",
      "Zaczynasz od pustego quizu i dodajesz wszystko sam.",
    ],
    [
      "ai",
      "Z pomocą AI",
      "Zaprojektuj quiz w rozmowie z ChatGPT, Claude albo Gemini.",
    ],
    [
      "copy",
      "Z innego quizu",
      "Skopiuj wybrane części swojego quizu albo przykładowego quizu.",
    ],
    ["file", "Z pliku szkicu", "Wczytaj plik .json wyeksportowany z edytora."],
  ] as const)("given the %s way", (mode, name, line) => {
    it("is one radio named by its name and line", () => {
      renderCard({ mode });

      const radio = screen.getByRole("radio", { name: `${name}${line}` });

      expect(radio).toHaveAttribute("name", "ways");
      expect(radio).not.toBeChecked();
    });
  });

  describe("given a checked card", () => {
    it("has its radio checked", () => {
      renderCard({ isChecked: true });

      expect(screen.getByRole("radio")).toBeChecked();
    });
  });

  describe("given a card laid out as a row", () => {
    it("keeps the picture beside the text at every size", () => {
      renderCard({ isRow: true });

      expect(screen.getByRole("radio").closest("label")).not.toHaveClass(
        "md:flex-col",
      );
    });
  });

  describe("when the card is clicked", () => {
    it("selects it", () => {
      const onSelect = renderCard();

      fireEvent.click(screen.getByText("Samodzielnie"));

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });
});
