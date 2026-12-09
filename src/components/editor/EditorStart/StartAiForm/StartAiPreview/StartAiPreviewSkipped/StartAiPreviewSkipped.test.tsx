import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiPreviewSkipped } from "./StartAiPreviewSkipped";

describe("<StartAiPreviewSkipped />", () => {
  describe("given nothing left out", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(<StartAiPreviewSkipped count={0} />);

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe.each([
    [1, "Pominięto 1 ustawienie, którego AI nie dodaje."],
    [3, "Pominięto 3 ustawienia, których AI nie dodaje."],
    [5, "Pominięto 5 ustawień, których AI nie dodaje."],
  ])("given %i settings left out", (count, sentence) => {
    it("says how many, in the right form, and where they are added", () => {
      const { container } = renderWithI18n(
        <StartAiPreviewSkipped count={count} />,
      );

      expect(container).toHaveTextContent(sentence);
      expect(container).toHaveTextContent(
        "Obrazy, linki i awatary dodasz w edytorze.",
      );
    });
  });
});
