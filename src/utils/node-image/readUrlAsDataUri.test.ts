import { afterEach, describe, expect, it, vi } from "vitest";

import { readUrlAsDataUri } from "./readUrlAsDataUri";

const stubFetch = (answer: () => Promise<Partial<Response>>) => {
  const fetchMock = vi.fn(answer);

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
};

describe("readUrlAsDataUri()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads the file at an address", async () => {
    stubFetch(async () => ({
      ok: true,
      blob: async () => new Blob(["ab"], { type: "image/png" }),
    }));

    await expect(readUrlAsDataUri("/a.png")).resolves.toBe(
      "data:image/png;base64,YWI=",
    );
  });

  it("returns a data URI as it is, asking for nothing", async () => {
    const fetchMock = stubFetch(async () => ({ ok: true }));

    await expect(readUrlAsDataUri("data:,a")).resolves.toBe("data:,a");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("gives nothing for a file that is missing", async () => {
    stubFetch(async () => ({ ok: false }));

    await expect(readUrlAsDataUri("/a.png")).resolves.toBeUndefined();
  });

  it("gives nothing for a file that cannot be reached", async () => {
    stubFetch(async () => {
      throw new TypeError("Failed to fetch");
    });

    await expect(readUrlAsDataUri("/a.png")).resolves.toBeUndefined();
  });
});
