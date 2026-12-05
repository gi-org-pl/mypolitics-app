import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { PreviewServer } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { spaFallbackPreview } from "./spaFallbackPreview";

type Middleware = (
  request: { method?: string; url?: string; headers: { accept?: string } },
  response: unknown,
  next: () => void,
) => void;

let root: string;

// The plugin with a preview server that only records its middleware.
const startPreview = () => {
  const use = vi.fn();
  const plugin = spaFallbackPreview();
  const hook = plugin.configurePreviewServer as (server: PreviewServer) => void;

  hook({
    config: { root, build: { outDir: "build/client" } },
    middlewares: { use },
  } as unknown as PreviewServer);

  return use.mock.calls[0][0] as Middleware;
};

const request = (middleware: Middleware, url: string) => {
  const incoming = { method: "GET", url, headers: { accept: "text/html" } };
  const next = vi.fn();

  middleware(incoming, {}, next);

  return { url: incoming.url, next };
};

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "spa-fallback-"));
  await mkdir(path.join(root, "build/client/quizzes/mypolitics"), {
    recursive: true,
  });
  for (const file of [
    "index.html",
    "__spa-fallback.html",
    "quizzes/mypolitics/index.html",
  ]) {
    await writeFile(path.join(root, "build/client", file), "<html></html>");
  }
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

describe("spaFallbackPreview()", () => {
  describe("given the preview of a build with prerendered pages", () => {
    it("serves a prerendered page from its own HTML", () => {
      const result = request(startPreview(), "/quizzes/mypolitics");

      expect(result.url).toBe("/quizzes/mypolitics/index.html");
      expect(result.next).toHaveBeenCalledTimes(1);
    });

    it("serves any other page from the empty shell of the app", () => {
      expect(request(startPreview(), "/results/abc").url).toBe(
        "/__spa-fallback.html",
      );
    });

    it("leaves a file to the static server", () => {
      expect(request(startPreview(), "/robots.txt").url).toBe("/robots.txt");
    });
  });
});
