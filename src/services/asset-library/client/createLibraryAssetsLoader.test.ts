import axios, { type AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { LIBRARY_MANIFEST_MAX_AGE_MS } from "@/constants/asset-library";
import { PARTY_MANIFEST } from "@/services/asset-library/utils/libraryManifest.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";

import { createLibraryAssetsLoader } from "./createLibraryAssetsLoader";

const setUp = (reply: AxiosAdapter) => {
  const adapter = vi.fn(routeRequests({ "GET party.json": reply }));
  let time = 0;
  const load = createLibraryAssetsLoader(axios.create({ adapter }), () => time);

  return {
    adapter,
    load,
    wait: (ms: number) => {
      time += ms;
    },
  };
};

describe("createLibraryAssetsLoader()", () => {
  describe("given the manifest of the kind", () => {
    it("gives its assets", async () => {
      const { load } = setUp(createApiReply(200, PARTY_MANIFEST));

      await expect(load("party")).resolves.toMatchObject({
        ok: true,
        assets: [{ id: "party-ko" }, { id: "party-razem" }],
      });
    });

    it("reads it once for as long as its cache lasts", async () => {
      const { adapter, load, wait } = setUp(
        createApiReply(200, PARTY_MANIFEST),
      );

      await Promise.all([load("party"), load("party")]);
      wait(LIBRARY_MANIFEST_MAX_AGE_MS - 1);
      await load("party");

      expect(adapter).toHaveBeenCalledTimes(1);
    });

    it("reads it again once its cache has run out", async () => {
      const { adapter, load, wait } = setUp(
        createApiReply(200, PARTY_MANIFEST),
      );

      await load("party");
      wait(LIBRARY_MANIFEST_MAX_AGE_MS);
      await load("party");

      expect(adapter).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a body that is not the manifest of the kind", () => {
    it("fails", async () => {
      const { load } = setUp(createApiReply(200, { kind: "flag", assets: [] }));

      await expect(load("party")).resolves.toEqual({ ok: false });
    });
  });

  describe("given a manifest that cannot be read", () => {
    it.each([
      ["a refusal", createApiReply(404)],
      ["no connection", createApiError("ERR_NETWORK")],
    ])(
      "fails on %s, and tries again on the next read",
      async (_name, reply) => {
        const { adapter, load } = setUp(reply);

        await expect(load("party")).resolves.toEqual({ ok: false });
        await load("party");

        expect(adapter).toHaveBeenCalledTimes(2);
      },
    );
  });
});
