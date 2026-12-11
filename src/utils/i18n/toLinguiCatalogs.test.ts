import { describe, expect, it } from "vitest";

import { toLinguiCatalogs } from "./toLinguiCatalogs";

describe("toLinguiCatalogs()", () => {
  describe("given a folder unit and a file unit", () => {
    const catalogs = toLinguiCatalogs([
      {
        name: "components/editor/EditorStart",
        sources: [
          { path: "src/components/editor/EditorStart", isDirectory: true },
        ],
      },
      {
        name: "pages/gdpr_._pdf",
        sources: [{ path: "src/pages/gdpr[.]pdf.tsx", isDirectory: false }],
      },
    ]);

    it("gives each unit its catalogue: a folder as it is, a file as an escaped glob", () => {
      expect(catalogs.slice(0, 2)).toEqual([
        {
          path: "<rootDir>/src/locales/{locale}/components/editor/EditorStart",
          include: ["src/components/editor/EditorStart/"],
        },
        {
          path: "<rootDir>/src/locales/{locale}/pages/gdpr_._pdf",
          include: ["src/pages/gdpr[[].[]]pdf.tsx"],
        },
      ]);
    });

    it("ends with the catalogue of the rest of src, without the units and the catalogues", () => {
      expect(catalogs[2]).toEqual({
        path: "<rootDir>/src/locales/{locale}/app",
        include: ["src"],
        exclude: [
          "src/locales/**",
          "src/components/editor/EditorStart/**",
          "src/pages/gdpr[[].[]]pdf.tsx",
        ],
      });
    });
  });

  describe("given no units", () => {
    it("still has the catalogue of the rest of src", () => {
      expect(toLinguiCatalogs([])).toEqual([
        {
          path: "<rootDir>/src/locales/{locale}/app",
          include: ["src"],
          exclude: ["src/locales/**"],
        },
      ]);
    });
  });
});
