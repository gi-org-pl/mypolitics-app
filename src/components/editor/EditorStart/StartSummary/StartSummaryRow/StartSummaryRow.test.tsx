import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartSummaryRow } from "./StartSummaryRow";

const renderRow = (props: { name: string; hint?: string; value?: string }) =>
  renderWithI18n(
    <dl>
      <StartSummaryRow {...props} />
    </dl>,
  );

describe("<StartSummaryRow />", () => {
  describe("given a name, a hint and a value", () => {
    it("shows the name with its hint as the term and the value as the definition", () => {
      renderRow({
        name: "Pytania",
        hint: "pytania z odpowiedziami",
        value: "12",
      });

      expect(screen.getByRole("term")).toHaveTextContent(
        "Pytaniapytania z odpowiedziami",
      );
      expect(screen.getByRole("definition")).toHaveTextContent("12");
    });
  });

  describe("given no hint", () => {
    it("shows the name alone", () => {
      renderRow({ name: "Język", value: "polski" });

      expect(screen.getByRole("term")).toHaveTextContent(/^Język$/);
    });
  });

  describe("given no value", () => {
    it("shows a dash", () => {
      renderRow({ name: "Osie" });

      expect(screen.getByRole("definition")).toHaveTextContent(/^-$/);
    });
  });

  describe("given a value of zero", () => {
    it("shows the zero, not a dash", () => {
      renderRow({ name: "Osie", value: "0" });

      expect(screen.getByRole("definition")).toHaveTextContent(/^0$/);
    });
  });
});
