// @vitest-environment node
import { execFile } from "node:child_process";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { LEGACY_QUIZ_TAKERS } from "../src/constants/legacy-quiz-takers";

const SCRIPT = path.resolve(__dirname, "refresh-legacy-takers.mjs");

const servers: Server[] = [];

const serveOldSite = async (toPage: (slug: string) => string) => {
  const server = createServer((request, response) => {
    response.end(toPage(request.url?.split("/").at(-1) ?? ""));
  });

  servers.push(server);
  await new Promise<void>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve()),
  );

  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
};

const toQuiz = (slug: string, surveysNumber: number) => ({
  slug,
  meta: { statistics: { surveysNumber } },
});

// The page of any quiz with that counter, which also names another quiz.
const toQuizPage = (counter: number) => (slug: string) => {
  const props = {
    similar: [toQuiz("another", 99_999_999)],
    quiz: toQuiz(slug, counter),
  };

  return `<script id="__NEXT_DATA__" type="application/json">${JSON.stringify({ props })}</script>`;
};

const run = (url: string) =>
  new Promise<{ code: unknown; output: string }>((resolve) => {
    execFile(
      process.execPath,
      [SCRIPT],
      { env: { ...process.env, LEGACY_SITE_URL: url } },
      (error, stdout, stderr) =>
        resolve({ code: error?.code ?? 0, output: stdout + stderr }),
    );
  });

describe("refresh-legacy-takers.mjs", () => {
  afterEach(async () => {
    await Promise.all(
      servers
        .splice(0)
        .map((server) => new Promise((resolve) => server.close(resolve))),
    );
  });

  describe("given the old site", () => {
    it("reads the counter of every quiz of the constant", async () => {
      const { code, output } = await run(
        await serveOldSite(toQuizPage(12_345_678)),
      );
      const lines = output.trim().split("\n");

      expect(lines.map((line) => line.split(":")[0]).sort()).toEqual(
        Object.keys(LEGACY_QUIZ_TAKERS).sort(),
      );
      expect(lines.every((line) => line.endsWith("-> 12_345_678"))).toBe(true);
      expect(code).toBe(0);
    });

    it("never takes a number below the one it has", async () => {
      const { output } = await run(await serveOldSite(toQuizPage(1)));

      for (const line of output.trim().split("\n")) {
        const [, before, after] = /: (\S+) -> (\S+)$/.exec(line) ?? [];

        expect(before).toBeDefined();
        expect(after).toBe(before);
      }
    });
  });

  describe("given a site without the counters, as after the switch", () => {
    it("fails", async () => {
      const { code, output } = await run(await serveOldSite(() => "<html>"));

      expect(output).toContain("has no counter");
      expect(code).toBe(1);
    });
  });
});
