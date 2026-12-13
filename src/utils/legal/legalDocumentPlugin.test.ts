import { describe, expect, it } from "vitest";

import { legalDocumentPlugin } from "./legalDocumentPlugin";

const SOURCE = [
  "---",
  "title: Regulamin serwisu",
  "description: Regulamin serwisu myPolitics: zasady korzystania z serwisu i prawa użytkowników.",
  "version: 1.0",
  "lastUpdated: 2023-09-17",
  "history: 1.0 | 2023-09-17 | Pierwsza wersja",
  "---",
  "## I. Pojęcia ogólne {#general-terms}",
  "",
  "Tekst.",
].join("\n");

type Transform = (
  source: string,
  id: string,
) => { code: string; map: null; moduleType: string } | null;

const transform = legalDocumentPlugin().transform as Transform;

const toModuleData = (code: string): unknown =>
  JSON.parse(code.replace(/^export default /, "").replace(/;$/, ""));

describe("legalDocumentPlugin()", () => {
  it("runs before the plugins of Vite itself", () => {
    expect(legalDocumentPlugin()).toMatchObject({
      name: "mypolitics:legal-document",
      enforce: "pre",
    });
  });

  describe("given a Markdown file of the legal documents", () => {
    it.each([
      "/repo/content/legal/terms.pl.md",
      "C:\\repo\\content\\legal\\terms.pl.md",
    ])("exports the parsed document from %s", (id) => {
      const result = transform(SOURCE, id);

      expect(result?.map).toBeNull();
      expect(result?.moduleType).toBe("js");
      expect(toModuleData(result?.code ?? "")).toMatchObject({
        title: "Regulamin serwisu",
        headings: [{ id: "general-terms", level: 2 }],
      });
    });
  });

  describe("given any other module", () => {
    it.each([
      "/repo/content/legal/terms.pl.md?raw",
      "/repo/src/assets/legal/notes.md",
      "/repo/src/utils/legal/parseLegalDocument.ts",
    ])("leaves %s to the other plugins", (id) => {
      expect(transform(SOURCE, id)).toBeNull();
    });
  });
});
