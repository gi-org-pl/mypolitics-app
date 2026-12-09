import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LanguageCode } from "./LanguageCode";

describe("<LanguageCode />", () => {
  describe("given a code and a name", () => {
    it("shows the code and gives a screen reader the name", () => {
      render(<LanguageCode code="PL" name="polski" />);

      expect(screen.getByText("PL")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("polski")).toHaveClass("sr-only");
    });
  });
});
