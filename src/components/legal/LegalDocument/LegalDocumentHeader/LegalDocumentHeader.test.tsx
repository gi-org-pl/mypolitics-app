import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentHeader } from "./LegalDocumentHeader";

const PROPS = {
  title: "Regulamin serwisu",
  version: "1.0",
  lastUpdated: "2023-09-17",
};

const getTerms = () =>
  screen.getAllByRole("term").map((term) => term.textContent);

describe("<LegalDocumentHeader />", () => {
  describe("given a version that is published", () => {
    it("names the document in the one first-level heading", () => {
      renderWithI18n(
        <LegalDocumentHeader {...PROPS} effectiveFrom="2026-12-05" />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Regulamin serwisu" }),
      ).toBeInTheDocument();
    });

    it("shows the version, the date it took effect and the last change", () => {
      renderWithI18n(
        <LegalDocumentHeader {...PROPS} effectiveFrom="2026-12-05" />,
      );

      expect(getTerms()).toEqual([
        "Wersja",
        "Obowiązuje od",
        "Ostatnia zmiana treści",
      ]);
      expect(
        screen.getAllByRole("definition").map((value) => value.textContent),
      ).toEqual(["1.0", "5 grudnia 2026", "17 września 2023"]);
    });
  });

  describe("given a version without the date it takes effect", () => {
    it("leaves that date out", () => {
      renderWithI18n(<LegalDocumentHeader {...PROPS} />);

      expect(getTerms()).toEqual(["Wersja", "Ostatnia zmiana treści"]);
    });
  });
});
