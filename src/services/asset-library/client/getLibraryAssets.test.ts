import { describe, expect, it, vi } from "vitest";

import { PARTY_MANIFEST } from "@/services/asset-library/utils/libraryManifest.fixtures";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";

import { getLibraryAssets } from "./getLibraryAssets";
import { getLibraryHttpClient } from "./getLibraryHttpClient";

describe("getLibraryAssets()", () => {
  it("reads the kind through the library's client, once for the whole app", async () => {
    const adapter = vi.fn(
      routeRequests({ "GET party.json": createApiReply(200, PARTY_MANIFEST) }),
    );
    getLibraryHttpClient().defaults.adapter = adapter;

    await expect(getLibraryAssets("party")).resolves.toMatchObject({
      ok: true,
      assets: [{ id: "party-ko" }, { id: "party-razem" }],
    });
    await getLibraryAssets("party");

    expect(adapter).toHaveBeenCalledTimes(1);
  });
});
