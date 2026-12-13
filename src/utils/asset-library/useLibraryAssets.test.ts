import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getLibraryAssets } from "@/services/asset-library/client/getLibraryAssets";

import { PARTY_ASSETS } from "./libraryAssets.fixtures";
import { useLibraryAssets } from "./useLibraryAssets";

vi.mock("@/services/asset-library/client/getLibraryAssets", () => ({
  getLibraryAssets: vi.fn(),
}));

const read = vi.mocked(getLibraryAssets);

describe("useLibraryAssets()", () => {
  beforeEach(() => {
    read.mockReset();
  });

  it("is loading, then ready with the assets of the kind", async () => {
    read.mockResolvedValue({ ok: true, assets: PARTY_ASSETS });
    const { result } = renderHook(() => useLibraryAssets("party"));

    expect(result.current.status).toBe("loading");
    await waitFor(() => expect(result.current.status).toBe("ready"));
    expect(result.current).toMatchObject({ assets: PARTY_ASSETS });
    expect(read).toHaveBeenCalledWith("party");
  });

  it("fails when they cannot be read, and reads them again on retry", async () => {
    read.mockResolvedValueOnce({ ok: false });
    read.mockResolvedValueOnce({ ok: true, assets: PARTY_ASSETS });
    const { result } = renderHook(() => useLibraryAssets("party"));

    await waitFor(() => expect(result.current.status).toBe("failed"));
    act(() => result.current.retry());
    await waitFor(() => expect(result.current.status).toBe("ready"));
    expect(read).toHaveBeenCalledTimes(2);
  });

  it("ignores an answer that comes after it is gone", async () => {
    let answer: (value: { ok: false }) => void = () => {};
    read.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    const { result, unmount } = renderHook(() => useLibraryAssets("party"));

    unmount();
    await act(async () => answer({ ok: false }));

    expect(result.current.status).toBe("loading");
  });
});
