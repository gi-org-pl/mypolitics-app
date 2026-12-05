import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { getLegalPageMeta } from "@/utils/legal/getLegalPageMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import GdprPage, { meta } from "./gdpr";

describe("<GdprPage />", () => {
  describe("given the address /gdpr", () => {
    it("shows the document under its title", () => {
      renderWithI18n(
        <MemoryRouter>
          <GdprPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Jak przetwarzamy dane?",
        }),
      ).toBeInTheDocument();
    });

    it("shows the summary above the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <GdprPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Najważniejsze w skrócie" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
      ).toEqual(getLegalDocument("gdpr").summary.map((item) => item.heading));
    });

    it("shows every section of the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <GdprPage />
        </MemoryRouter>,
      );

      for (const heading of getLegalDocument("gdpr").headings) {
        expect(
          screen.getByRole("heading", {
            level: heading.level,
            name: heading.text,
          }),
        ).toHaveAttribute("id", heading.id);
      }
    });
  });

  describe("meta", () => {
    it("gives the page the head tags of its document", () => {
      const matches = [{ meta: getSiteMeta() }, { meta: [] }];

      expect(
        meta({ matches } as unknown as Parameters<typeof meta>[0]),
      ).toEqual(getLegalPageMeta("gdpr", matches));
    });
  });
});
