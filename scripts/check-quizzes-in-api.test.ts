// @vitest-environment node
import { execFile } from "node:child_process";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import table from "./quizzes-in-api.json";

const SCRIPT = path.resolve(__dirname, "check-quizzes-in-api.mjs");
const COUNTED = ["questions", "orientations", "categories", "axis"] as const;

const servers: Server[] = [];

// The API with one quiz in it, as the table wants it, with `addedTags` besides
// the tags the table names.
const serveQuiz = async (slug: string, addedTags: string[]) => {
  const quiz = table.quizzes.find((candidate) => candidate.slug === slug);

  if (!quiz?.counts) throw new Error(`No counts of ${slug} in the table`);

  const { counts } = quiz;
  const survey = {
    id: `id-${slug}`,
    slugs: [slug],
    title: quiz.title,
    description: "A description",
    type: quiz.type,
    status: "PUBLISHED",
    isPublic: true,
    tags: [...quiz.specialTags, ...quiz.topics, ...addedTags],
    ...Object.fromEntries(
      COUNTED.map((key) => [key, Array(counts[key]).fill({})]),
    ),
  };
  const sections = Array(counts.resultModules).fill({
    type: "header",
    config: [{ key: "lowMatch", value: "named" }],
  });
  const replies: Record<string, unknown> = {
    "/v1/survey": [survey],
    [`/v1/survey/${slug}`]: survey,
    [`/v1/survey/${survey.id}/result-sections`]: sections,
  };

  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    const reply = replies[pathname];

    response.statusCode = reply === undefined ? 404 : 200;
    response.end(JSON.stringify(reply ?? {}));
  });

  servers.push(server);
  await new Promise<void>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve()),
  );

  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
};

const check = async (slug: string, addedTags: string[]) => {
  const url = await serveQuiz(slug, addedTags);

  return new Promise<{ code: unknown; output: string }>((resolve) => {
    execFile(
      process.execPath,
      [SCRIPT, slug],
      { env: { ...process.env, VITE_API_URL: url } },
      (error, stdout, stderr) =>
        resolve({ code: error?.code ?? 0, output: stdout + stderr }),
    );
  });
};

describe("check-quizzes-in-api.mjs", () => {
  afterEach(async () => {
    await Promise.all(
      servers
        .splice(0)
        .map((server) => new Promise((resolve) => server.close(resolve))),
    );
  });

  describe("given a quiz of the educational section", () => {
    it.each(["przyszlosc-europy", "jak-dobrze-znasz-50-stanow-usa"])(
      "is ready with the tag of its grant (%s)",
      async (slug) => {
        const { code, output } = await check(slug, ["funding-fm"]);

        expect(output).toMatch(new RegExp(`^READY +${slug} `));
        expect(code).toBe(0);
      },
    );

    it.each(["przyszlosc-europy", "jak-dobrze-znasz-50-stanow-usa"])(
      "is wrong without it, and says what to switch on (%s)",
      async (slug) => {
        const { code, output } = await check(slug, []);

        expect(output).toMatch(new RegExp(`^WRONG +${slug} `));
        expect(output).toContain(
          'switch on "Fundusz Młodzieżowy" under "Finansowanie"',
        );
        expect(code).toBe(1);
      },
    );

    it("is wrong with the tag of another grant too", async () => {
      const { code, output } = await check("przyszlosc-europy", [
        "funding-fm",
        "funding-proo",
      ]);

      expect(output).toContain('switch off "PROO" under "Finansowanie"');
      expect(output).not.toContain("switch on");
      expect(code).toBe(1);
    });
  });

  describe("given a quiz no grant paid for", () => {
    it("is ready without a funding tag", async () => {
      const { code, output } = await check("2137values", []);

      expect(output).toMatch(/^READY +2137values /);
      expect(code).toBe(0);
    });

    it("is wrong with one, and says what to switch off", async () => {
      const { code, output } = await check("2137values", ["funding-fm"]);

      expect(output).toMatch(/^WRONG +2137values /);
      expect(output).toContain(
        'switch off "Fundusz Młodzieżowy" under "Finansowanie"',
      );
      expect(code).toBe(1);
    });
  });
});
