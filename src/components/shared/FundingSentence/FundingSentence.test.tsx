import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FundingSentence } from "./FundingSentence";

describe("<FundingSentence />", () => {
  describe("given the marking of a programme", () => {
    it("says the whole official sentence, not set in capitals", () => {
      const { container } = renderWithI18n(
        <FundingSentence marks={FUNDING_MARKS.proo} />,
      );

      expect(container).toHaveTextContent(
        "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Rozwoju Organizacji Obywatelskich na lata 2018⁠–⁠2030 PROO",
      );
      expect(container.querySelector("p")).not.toHaveClass("uppercase");
    });
  });
});
