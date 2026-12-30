import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFunding } from "./QuizFunding";

describe("<QuizFunding />", () => {
  describe("given a quiz one programme paid for", () => {
    it("shows the marking of that programme", () => {
      renderWithI18n(<QuizFunding tags={["world", "funding-fm"]} />);

      expect(screen.getAllByText(/^Sfinansowano/)).toHaveLength(1);
      expect(
        screen.getByText(/Fundusz Młodzieżowy na lata/),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz two programmes paid for", () => {
    it("shows the marking of each", () => {
      renderWithI18n(<QuizFunding tags={["funding-fm", "funding-proo"]} />);

      expect(screen.getAllByText(/^Sfinansowano/)).toHaveLength(2);
    });
  });

  describe("given a quiz without a funding tag", () => {
    it.each([
      ["no tags", undefined],
      ["other tags", ["world"]],
    ])("draws nothing: %s", (_, tags) => {
      const { container } = renderWithI18n(<QuizFunding tags={tags} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
