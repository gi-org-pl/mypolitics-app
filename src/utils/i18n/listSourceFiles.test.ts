import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { listSourceFiles } from "./listSourceFiles";

describe("listSourceFiles()", () => {
  let rootDir = "";

  const write = (file: string) => {
    mkdirSync(path.dirname(path.join(rootDir, file)), { recursive: true });
    writeFileSync(path.join(rootDir, file), "");
  };

  beforeEach(() => {
    rootDir = mkdtempSync(path.join(tmpdir(), "list-source-files-"));
  });

  afterEach(() => {
    rmSync(rootDir, { recursive: true, force: true });
  });

  describe("given a repository with sources, other files and catalogues", () => {
    it("lists the sources below src, with forward slashes, sorted", () => {
      for (const file of [
        "src/root.tsx",
        "src/components/home/HomeHero/HomeHero.tsx",
        "src/constants/home.ts",
        "src/index.css",
        "src/assets/icons/arrow.svg",
        "src/locales/en/messages.ts",
        "src/locales/en/app.po",
        "e2e/home/home.spec.ts",
      ]) {
        write(file);
      }

      expect(listSourceFiles(rootDir)).toEqual([
        "src/components/home/HomeHero/HomeHero.tsx",
        "src/constants/home.ts",
        "src/root.tsx",
      ]);
    });
  });
});
