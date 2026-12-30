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

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import quizList from "@/utils/vitest/quiz-list.json";

import { loadListedQuizSlugs } from "./loadListedQuizSlugs";

const TIMEOUT_MS = 60_000; // it transforms the modules of the loader itself

// The loader runs apart from the test, so the list is given over the network.
describe("loadListedQuizSlugs()", () => {
  let server: Server;
  let reply: unknown;

  beforeAll(async () => {
    server = createServer((_, response) => {
      response
        .writeHead(200, { "content-type": "application/json" })
        .end(JSON.stringify(reply));
    });
    await new Promise<void>((resolve) => server.listen(0, resolve));
  });

  afterAll(() => {
    server.close();
  });

  beforeEach(() => {
    const { port } = server.address() as AddressInfo;

    reply = quizList;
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
      "gives every quiz of the list, read once",
      async () => {
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "1");

        const slugs = await loadListedQuizSlugs();
        const expected = getPreparedQuizEntries().map(({ slug }) => slug);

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

    it(
      "gives none for an empty list when the build allows one",
      async () => {
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "0");
        reply = [];

        await expect(loadListedQuizSlugs()).resolves.toEqual([]);
      },
      TIMEOUT_MS,
    );

    it(
      "rejects when the API does not give a list, even if it may be empty",
      async () => {
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "0");
        reply = { message: "down" };

        await expect(loadListedQuizSlugs()).rejects.toThrow("is no list");
      },
      TIMEOUT_MS,
    );
  });
});
