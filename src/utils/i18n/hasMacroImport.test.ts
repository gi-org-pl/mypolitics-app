import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { hasMacroImport } from "./hasMacroImport";

// Spelled in parts: written out, the imports would make this file a source of
// texts for the catalogues itself.
const LINGUI = ["@", "lingui"].join("");

describe("hasMacroImport()", () => {
  let rootDir = "";

  const check = (source: string) => {
    writeFileSync(path.join(rootDir, "file.ts"), source);
    return hasMacroImport(rootDir, "file.ts");
  };

  beforeEach(() => {
    rootDir = mkdtempSync(path.join(tmpdir(), "has-macro-import-"));
  });

  afterEach(() => {
    rmSync(rootDir, { recursive: true, force: true });
  });

  describe("given a file importing a macro", () => {
    it.each([
      `import { Trans } from "${LINGUI}/react/macro";`,
      `import { msg } from '${LINGUI}/core/macro';`,
      `import { t } from "${LINGUI}/macro";`,
    ])("says yes for %s", (source) => {
      expect(check(source)).toBe(true);
    });
  });

  describe("given a file using Lingui without a macro", () => {
    it.each([
      `import { i18n } from "${LINGUI}/core";`,
      `import type { MessageDescriptor } from "${LINGUI}/core";`,
      `import { useLingui } from "${LINGUI}/react";`,
      "export const a = 1;",
    ])("says no for %s", (source) => {
      expect(check(source)).toBe(false);
    });
  });
});
