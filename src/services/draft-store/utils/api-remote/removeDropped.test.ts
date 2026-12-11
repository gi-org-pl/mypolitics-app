import { describe, expect, it } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { removeDropped } from "./removeDropped";

const setup = (status = 204) => {
  const routes: string[] = [];
  const http = createAccountHttp(async (config) => {
    routes.push(`${config.method?.toUpperCase()} ${config.url}`);

    return createApiReply(status)(config);
  });

  return { http, routes };
};

const endpoint = (id: string) => `/v1/survey/s1/categories/${id}`;

describe("removeDropped()", () => {
  describe("given items the draft still has", () => {
    it("removes nothing", async () => {
      const { http, routes } = setup();

      const ids = await removeDropped(http, {
        sent: [{ id: "c1" }],
        next: [{ id: "c1" }],
        ids: { c1: "api-c1" },
        endpoint,
      });

      expect(routes).toEqual([]);
      expect(ids).toEqual({ c1: "api-c1" });
    });
  });

  describe("given an item the draft no longer has", () => {
    it("removes it from the copy and from the id map", async () => {
      const { http, routes } = setup();

      const ids = await removeDropped(http, {
        sent: [{ id: "c1" }, { id: "c2" }],
        next: [{ id: "c2" }],
        ids: { c1: "api-c1", c2: "api-c2", a1: "api-a1" },
        endpoint,
      });

      expect(routes).toEqual(["DELETE /v1/survey/s1/categories/api-c1"]);
      expect(ids).toEqual({ c2: "api-c2", a1: "api-a1" });
    });
  });

  describe("given a dropped item the copy has no id for", () => {
    it("removes nothing for it", async () => {
      const { http, routes } = setup();

      await removeDropped(http, {
        sent: [{ id: "c1" }],
        next: [],
        ids: {},
        endpoint,
      });

      expect(routes).toEqual([]);
    });
  });

  describe("given a removal the API refuses", () => {
    it("rejects with the request's error", async () => {
      const { http } = setup(409);

      await expect(
        removeDropped(http, {
          sent: [{ id: "c1" }],
          next: [],
          ids: { c1: "api-c1" },
          endpoint,
        }),
      ).rejects.toMatchObject({ response: { status: 409 } });
    });
  });
});
