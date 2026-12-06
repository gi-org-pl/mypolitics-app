import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { measureInitialScripts } from "./measureInitialScripts";

let directory: string;

const ENTRY = "export const a = 1;".repeat(50);
const ROOT = "export const b = 2;".repeat(80);

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "budget-"));
  await mkdir(path.join(directory, "assets"));
  await writeFile(path.join(directory, "assets/entry-1.js"), ENTRY);
  await writeFile(path.join(directory, "assets/root-2.js"), ROOT);
  await writeFile(
    path.join(directory, "index.html"),
    '<link rel="modulepreload" href="/assets/entry-1.js"/><script type="module">import "/assets/root-2.js";import("/assets/entry-1.js");</script>',
  );
});

afterEach(async () => {
  await rm(directory, { recursive: true, force: true });
});

describe("measureInitialScripts()", () => {
  describe("given a built page", () => {
    it("sums the gzip size of every script it loads, each once", async () => {
      expect(await measureInitialScripts(directory, "index.html")).toEqual({
        htmlFile: "index.html",
        files: 2,
        gzipBytes:
          gzipSync(Buffer.from(ENTRY)).byteLength +
          gzipSync(Buffer.from(ROOT)).byteLength,
      });
    });
  });
});
