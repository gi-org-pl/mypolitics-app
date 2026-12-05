import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { assertScriptBudget } from "./assertScriptBudget";

let directory: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "budget-"));
  await mkdir(path.join(directory, "assets"));
  await writeFile(
    path.join(directory, "assets/entry-1.js"),
    // Random digits do not compress, so the size is known roughly.
    Array.from({ length: 4000 }, (_, index) => (index * 7919) % 10).join(""),
  );
  await writeFile(
    path.join(directory, "index.html"),
    '<script type="module" src="/assets/entry-1.js"></script>',
  );
});

afterEach(async () => {
  await rm(directory, { recursive: true, force: true });
});

describe("assertScriptBudget()", () => {
  describe("given pages within the budget", () => {
    it("writes the numbers and passes", async () => {
      const log = vi.fn();

      await expect(
        assertScriptBudget(directory, ["index.html"], 100 * 1024, log),
      ).resolves.toBeUndefined();
      expect(log).toHaveBeenCalledWith(
        expect.stringMatching(/^Initial JavaScript budget:\nok {2}index\.html/),
      );
    });
  });

  describe("given a page over the budget", () => {
    it("writes the numbers and fails", async () => {
      const log = vi.fn();

      await expect(
        assertScriptBudget(directory, ["index.html"], 10, log),
      ).rejects.toThrow(/OVER {2}index\.html/);
      expect(log).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a page whose HTML names no script", () => {
    it("fails instead of measuring 0 bytes", async () => {
      await writeFile(path.join(directory, "empty.html"), "<p>No scripts</p>");
      const log = vi.fn();

      await expect(
        assertScriptBudget(
          directory,
          ["index.html", "empty.html"],
          100 * 1024,
          log,
        ),
      ).rejects.toThrow(/No scripts found in empty\.html/);
      expect(log).not.toHaveBeenCalled();
    });
  });
});
