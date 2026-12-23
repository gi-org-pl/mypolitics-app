// @vitest-environment node
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import quizList from "@/utils/vitest/quiz-list.json";

import { loadListedQuizSlugs } from "./loadListedQuizSlugs";

const TIMEOUT_MS = 60_000; // it transforms the modules of the loader itself

// The loader runs apart from the test, so the list is given over the network.
describe("loadListedQuizSlugs()", () => {
  let server: Server;

  beforeAll(async () => {
    server = createServer((_, response) => {
      response
        .writeHead(200, { "content-type": "application/json" })
        .end(JSON.stringify(quizList));
    });
    await new Promise<void>((resolve) => server.listen(0, resolve));
  });

  afterAll(() => {
    server.close();
  });

  beforeEach(() => {
    const { port } = server.address() as AddressInfo;

    vi.stubEnv("VITE_API_URL", `http://localhost:${port}`);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    Reflect.deleteProperty(globalThis, "listedQuizSlugs");
  });

  describe("given a build that does not need the list", () => {
    it("gives none", async () => {
      vi.stubEnv("VITE_QUIZ_LIST_MIN", "");

      await expect(loadListedQuizSlugs()).resolves.toEqual([]);
    });
  });

  describe("given a build that needs it", () => {
    it(
      "gives every quiz of the list without a page of its own, read once",
      async () => {
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "1");

        const slugs = await loadListedQuizSlugs();
        const expected = getPreparedQuizEntries()
          .map(({ slug }) => slug)
          .filter((slug) => !(slug in QUIZ_PROJECT_IDS));

        expect(slugs).toHaveLength(expected.length);
        expect(new Set(slugs)).toEqual(new Set(expected));
        await expect(loadListedQuizSlugs()).resolves.toBe(slugs);
      },
      TIMEOUT_MS,
    );

    it(
      "rejects when the list is shorter than the build needs",
      async () => {
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "1000");

        await expect(loadListedQuizSlugs()).rejects.toThrow(
          "the build needs 1000",
        );
      },
      TIMEOUT_MS,
    );
  });
});
