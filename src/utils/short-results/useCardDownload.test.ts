import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { downloadBlob } from "@/utils/file/downloadBlob";

import { useCardDownload } from "./useCardDownload";

vi.mock("@/utils/file/downloadBlob", () => ({ downloadBlob: vi.fn() }));

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("useCardDownload()", () => {
  beforeEach(() => vi.mocked(sendFileDownloaded).mockClear());

  it("saves the picture and tells analytics of it, without its name", async () => {
    const picture = new Blob(["x"]);
    const { result } = renderHook(() =>
      useCardDownload(async () => picture, "wynik-lewica.png"),
    );

    await act(() => result.current.download());

    expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
      "wynik-lewica.png",
      picture,
    );
    expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith(
      "result-picture",
    );
  });

  it("tells nothing when no picture was drawn", async () => {
    const { result } = renderHook(() =>
      useCardDownload(() => Promise.reject(new Error("canvas")), "wynik.png"),
    );

    await act(() => result.current.download());

    expect(result.current.hasDownloadFailed).toBe(true);
    expect(sendFileDownloaded).not.toHaveBeenCalled();
  });
});
