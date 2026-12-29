import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { CategoryStops } from "./CategoryStops";

const renderStops = (leftOutIds: string[] = []) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <CategoryStops
      arrows={RESULT_ARROWS}
      leftOutIds={leftOutIds}
      onToggle={onToggle}
    />,
  );

  return onToggle;
};

describe("<CategoryStops />", () => {
  describe("given the arrows of a result", () => {
    it("gives each category that moved the position its number, its name and a sentence", () => {
      renderStops();

      const stops = screen.getAllByTestId("contributions-stop");

      expect(stops).toHaveLength(2);
      expect(stops[0]).toHaveTextContent("1");
      expect(stops[0]).toHaveTextContent("Światopogląd");
      expect(
        screen.getByText(
          "Pytania 1-43 przesunęły Cię lekko w prawo i wyraźnie w dół.",
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Pytania 64-81 przesunęły Cię wyraźnie w lewo i lekko w dół.",
        ),
      ).toBeInTheDocument();
    });

    it("names the categories that hardly moved it and the ones with no compass question", () => {
      renderStops();

      expect(
        screen.getByText("Ustrój, Polityka zagraniczna: prawie bez wpływu."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Ekologia: nie wpływa na kompas."),
      ).toBeInTheDocument();
    });
  });

  describe("given a category that is left out", () => {
    it("shows it as off and the others as on", () => {
      renderStops(["Gospodarka"]);

      expect(
        screen.getByRole("switch", { name: "Światopogląd" }),
      ).toBeChecked();
      expect(
        screen.getByRole("switch", { name: "Gospodarka" }),
      ).not.toBeChecked();
    });
  });

  describe("when a category is switched", () => {
    it("says which one", () => {
      const onToggle = renderStops();

      fireEvent.click(screen.getByRole("switch", { name: "Gospodarka" }));

      expect(onToggle).toHaveBeenCalledExactlyOnceWith("Gospodarka");
    });
  });
});
