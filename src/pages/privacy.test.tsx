import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { getLegalPageMeta } from "@/utils/legal/getLegalPageMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import PrivacyPage, { meta } from "./privacy";

describe("<PrivacyPage />", () => {
  describe("given the address /privacy", () => {
    it("shows the document under its title", () => {
      renderWithI18n(
        <MemoryRouter>
          <PrivacyPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Polityka prywatności" }),
      ).toBeInTheDocument();
    });

    it("shows the summary above the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <PrivacyPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Najważniejsze w skrócie" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
      ).toEqual(
        getLegalDocument("privacy").summary.map((item) => item.heading),
      );
    });

    it("shows every section of the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <PrivacyPage />
        </MemoryRouter>,
      );

      for (const heading of getLegalDocument("privacy").headings) {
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
      ).toEqual(getLegalPageMeta("privacy", matches));
    });
  });
});
