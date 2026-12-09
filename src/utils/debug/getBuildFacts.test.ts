import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";

import { getBuildFacts } from "./getBuildFacts";

const toRecord = () =>
  Object.fromEntries(getBuildFacts().map(({ id, value }) => [id, value]));

describe("getBuildFacts()", () => {
  afterEach(() => vi.unstubAllEnvs());

  describe("given a build with the mocks and an API address", () => {
    it("says the mocks are on and prints the address", () => {
      vi.stubEnv("VITE_QUIZ_MOCKS", "true");
      vi.stubEnv("VITE_API_URL", " https://api.example.test ");
      vi.stubEnv("VITE_ANSWER_COUNTS_URL", "https://counts.example.test/v1");

      expect(toRecord()).toMatchObject({
        api: "https://api.example.test",
        quizMocks: true,
        answerCounts: true,
      });
    });
  });

  describe("given a build without them", () => {
    it("says the mocks are off, the counts are not configured, and the API is the default one", () => {
      vi.stubEnv("VITE_QUIZ_MOCKS", "");
      vi.stubEnv("VITE_API_URL", "");
      vi.stubEnv("VITE_ANSWER_COUNTS_URL", "not an address");

      expect(toRecord()).toMatchObject({
        api: DEFAULT_API_URL,
        quizMocks: false,
        answerCounts: false,
      });
    });
  });

  it("lists the mode and whether the result link is configured, never the address of an endpoint", () => {
    vi.stubEnv("VITE_ANSWER_COUNTS_URL", "https://counts.example.test/v1");

    const facts = getBuildFacts();

    expect(facts.map(({ id }) => id)).toEqual([
      "mode",
      "api",
      "quizMocks",
      "resultLink",
      "answerCounts",
    ]);
    expect(typeof facts.find(({ id }) => id === "resultLink")?.value).toBe(
      "boolean",
    );
    expect(JSON.stringify(facts)).not.toContain("counts.example.test");
  });
});
