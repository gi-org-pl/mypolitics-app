import { afterEach, describe, expect, it, vi } from "vitest";

import { hasApiQuiz } from "./hasApiQuiz";

describe("hasApiQuiz()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("asks the API for the quiz without its content", async () => {
    const fetch = vi.fn(async () => new Response(null));

    vi.stubGlobal("fetch", fetch);
    await hasApiQuiz("water-in-the-city");

    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      "https://api.mypolitics.pl/api/v1/survey/water-in-the-city",
      expect.objectContaining({ method: "HEAD" }),
    );
  });

  it.each([
    [200, true],
    [404, false],
    [429, undefined],
    [500, undefined],
  ])("reads the status %s as %s", async (status, expected) => {
    vi.stubGlobal("fetch", async () => new Response(null, { status }));

    expect(await hasApiQuiz("water-in-the-city")).toBe(expected);
  });

  it("does not know when the API does not answer", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new DOMException("Timed out", "TimeoutError");
    });

    expect(await hasApiQuiz("water-in-the-city")).toBeUndefined();
  });
});
