import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";

import { getBuildFacts } from "./getBuildFacts";

const toRecord = () =>
  Object.fromEntries(getBuildFacts().map(({ id, value }) => [id, value]));

describe("getBuildFacts()", () => {
  afterEach(() => vi.unstubAllEnvs());

  describe("given a build with an API address and the answer counts", () => {
    it("prints the address and says the counts are configured", () => {
      vi.stubEnv("VITE_API_URL", " https://api.example.test ");
      vi.stubEnv("VITE_ANSWER_COUNTS_URL", "https://counts.example.test/v1");

      expect(toRecord()).toMatchObject({
        api: "https://api.example.test",
        answerCounts: true,
      });
    });
  });

  describe("given a build without them", () => {
    it("says the counts are not configured, and the API is the default one", () => {
      vi.stubEnv("VITE_API_URL", "");
      vi.stubEnv("VITE_ANSWER_COUNTS_URL", "not an address");

      expect(toRecord()).toMatchObject({
        api: DEFAULT_API_URL,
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
      "resultLink",
      "answerCounts",
    ]);
    expect(typeof facts.find(({ id }) => id === "resultLink")?.value).toBe(
      "boolean",
    );
    expect(JSON.stringify(facts)).not.toContain("counts.example.test");
  });
});
