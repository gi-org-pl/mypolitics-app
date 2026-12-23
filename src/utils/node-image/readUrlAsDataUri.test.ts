import { afterEach, describe, expect, it, vi } from "vitest";

import { NODE_IMAGE_READ_TIMEOUT_MS } from "@/constants/node-image";
import { readUrlAsDataUri } from "./readUrlAsDataUri";

const stubFetch = (answer: () => Promise<Partial<Response>>) => {
  const fetchMock = vi.fn(answer);

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
};

describe("readUrlAsDataUri()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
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

  it.each([
    ["never answers", () => new Promise<never>(() => undefined)],
    [
      "stalls after it answered",
      async () => ({
        ok: true,
        blob: () => new Promise<never>(() => undefined),
      }),
    ],
  ])("gives nothing for a file whose connection %s", async (_, answer) => {
    vi.useFakeTimers();
    stubFetch(answer);

    const settled = vi.fn();

    readUrlAsDataUri("/a.png").then(settled);
    await vi.advanceTimersByTimeAsync(NODE_IMAGE_READ_TIMEOUT_MS - 1);

    expect(settled).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);

    expect(settled).toHaveBeenCalledWith(undefined);
  });
});
