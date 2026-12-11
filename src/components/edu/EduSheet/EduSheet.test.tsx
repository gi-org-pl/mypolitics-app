import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EduSheet } from "./EduSheet";

describe("<EduSheet />", () => {
  describe("given a tag, a title and the text", () => {
    it("is a figure named by its title, with the tag and the text", () => {
      render(
        <EduSheet tag="Szkic treści" title="Karta pracy">
          <p>Wymień siedem państw.</p>
        </EduSheet>,
      );

      expect(
        screen.getByRole("figure", { name: "Karta pracy" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Szkic treści")).toBeInTheDocument();
      expect(screen.getByText("Wymień siedem państw.")).toBeInTheDocument();
    });
  });
});
