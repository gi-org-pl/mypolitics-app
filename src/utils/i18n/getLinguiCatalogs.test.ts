import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { getLinguiCatalogs } from "./getLinguiCatalogs";

// Spelled in parts: written out, the imports would make this file a source of
// texts for the catalogues itself.
const LINGUI = ["@", "lingui"].join("");

const MACRO = `import { Trans } from "${LINGUI}/react/macro";\n`;

describe("getLinguiCatalogs()", () => {
  let rootDir = "";

  const write = (file: string, source: string) => {
    mkdirSync(path.dirname(path.join(rootDir, file)), { recursive: true });
    writeFileSync(path.join(rootDir, file), source);
  };

  beforeEach(() => {
    rootDir = mkdtempSync(path.join(tmpdir(), "get-lingui-catalogs-"));
  });

  afterEach(() => {
    rmSync(rootDir, { recursive: true, force: true });
  });

  describe("given a repository with texts in some places", () => {
    it("has a catalogue for each unit with texts, then the one of the rest", () => {
      write("src/components/home/HomeHero/HomeHero.tsx", MACRO);
      write("src/components/home/HomeGrid/HomeGrid.tsx", "export {};\n");
      write("src/constants/home.ts", MACRO);
      write("src/root.tsx", MACRO);

      expect(getLinguiCatalogs(rootDir).map(({ path }) => path)).toEqual([
        "<rootDir>/src/locales/{locale}/components/home/HomeHero",
        "<rootDir>/src/locales/{locale}/constants/home",
        "<rootDir>/src/locales/{locale}/app",
      ]);
    });
  });
});
