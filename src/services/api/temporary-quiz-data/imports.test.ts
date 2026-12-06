// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

// The folder of temporary quiz data is reached only through its entry, and
// only by the API service, so that deleting it (#479) touches nothing else.
// Tests and fixtures (`*.test.*`, `*.fixtures.*`) are left out: they reach no
// build, and a test may read the data to check what the app does with it.
// Everything else in `src/` is checked, stories included.

const SRC = fileURLToPath(new URL("../../..", import.meta.url));
const FOLDER = "services/api/temporary-quiz-data/";
const ENTRY = "@/services/api/temporary-quiz-data";
const SOURCE_PATTERN = /\.(ts|tsx)$/;
const TEST_PATTERN = /\.(test|fixtures)\.(ts|tsx)$/;
const SPECIFIER_PATTERN =
  /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["'`]([^"'`]+)["'`]/g;

// Every source file under a folder, as a path relative to `src/` with
// forward slashes.
const listSources = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);

    if (entry.isDirectory()) return listSources(path);

    return SOURCE_PATTERN.test(entry.name)
      ? [relative(SRC, path).replaceAll("\\", "/")]
      : [];
  });

// The modules a source imports, statically or dynamically.
const findSpecifiers = (source: string): string[] =>
  [...source.matchAll(SPECIFIER_PATTERN)].map(([, specifier]) => specifier);

const isTemporaryData = (specifier: string) =>
  specifier.includes("temporary-quiz-data");

// Every non-test source outside the folder, with the imports of the folder
// it has.
const importers = listSources(SRC)
  .filter((path) => !path.startsWith(FOLDER) && !TEST_PATTERN.test(path))
  .map((path) => ({
    path,
    specifiers: findSpecifiers(readFileSync(join(SRC, path), "utf8")).filter(
      isTemporaryData,
    ),
  }))
  .filter(({ specifiers }) => specifiers.length > 0);

describe("the imports of the temporary quiz data", () => {
  it("come only from the API service", () => {
    expect(
      importers
        .filter(({ path }) => !path.startsWith("services/api/"))
        .map(({ path }) => path),
    ).toEqual([]);
  });

  it("go only to the entry of the folder", () => {
    expect(
      importers.flatMap(({ specifiers }) =>
        specifiers.filter((specifier) => specifier !== ENTRY),
      ),
    ).toEqual([]);
  });

  it("are the API client's, the landing pages' reader and the reader of the app's own lists", () => {
    expect(importers.map(({ path }) => path).sort()).toEqual([
      "services/api/client/apiClient.ts",
      "services/api/client/getTemporaryQuizSurvey.ts",
      "services/api/utils/result-module/getOwnResultModules.ts",
    ]);
  });

  it("are found however a module is imported", () => {
    expect(
      findSpecifiers(
        [
          'import { a } from "@/services/api/temporary-quiz-data";',
          "import type { B } from '../services/api/temporary-quiz-data/b';",
          'export { c } from "./c";',
          'import "./side-effect";',
          'const d = await import("@/services/api/temporary-quiz-data/d");',
        ].join("\n"),
      ),
    ).toEqual([
      "@/services/api/temporary-quiz-data",
      "../services/api/temporary-quiz-data/b",
      "./c",
      "./side-effect",
      "@/services/api/temporary-quiz-data/d",
    ]);
  });
});
