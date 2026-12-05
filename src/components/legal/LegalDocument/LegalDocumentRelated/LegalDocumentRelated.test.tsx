import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import type { LegalDocumentKind } from "@/types/legal";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentRelated } from "./LegalDocumentRelated";

const renderRelated = (kind: LegalDocumentKind) =>
  renderWithI18n(
    <MemoryRouter>
      <LegalDocumentRelated kind={kind} />
    </MemoryRouter>,
  );

const getLinkNames = () =>
  within(screen.getByRole("navigation", { name: "Inne dokumenty" }))
    .getAllByRole("link")
    .map((link) => link.textContent);

describe("<LegalDocumentRelated />", () => {
  describe.each([
    ["terms", ["Polityka prywatności", "Jak przetwarzamy dane?"]],
    ["privacy", ["Regulamin serwisu", "Jak przetwarzamy dane?"]],
    ["gdpr", ["Regulamin serwisu", "Polityka prywatności"]],
  ] as const)("given the %s page", (kind, names) => {
    it("links the other two documents", () => {
      renderRelated(kind);

      expect(getLinkNames()).toEqual(names);
    });
  });

  describe("given any page", () => {
    it("links each document to its address", () => {
      renderRelated("terms");

      expect(
        screen.getByRole("link", { name: "Polityka prywatności" }),
      ).toHaveAttribute("href", PATHS.privacy);
      expect(
        screen.getByRole("link", { name: "Jak przetwarzamy dane?" }),
      ).toHaveAttribute("href", PATHS.gdpr);
    });
  });
});
