import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { acceptTerms } from "./acceptTerms";

const accept = (reply: Parameters<typeof routeRequests>[0][string]) =>
  acceptTerms(
    createAccountHttp(routeRequests({ "PUT /v1/account/me/terms": reply })),
    "2026-10-01",
  );

describe("acceptTerms()", () => {
  describe("given the current version", () => {
    it("sends it", async () => {
      const reply = vi.fn(createApiReply(200));

      await accept(reply);

      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual({
        termsVersion: "2026-10-01",
      });
    });

    it("is done", async () => {
      await expect(accept(createApiReply(200))).resolves.toEqual({
        kind: "done",
      });
    });
  });

  describe("given a version that is not current", () => {
    it("reads the current one", async () => {
      await expect(
        accept(
          createApiReply(422, {
            context: { currentTermsVersion: "2026-12-01" },
          }),
        ),
      ).resolves.toEqual({
        kind: "terms-outdated",
        currentTermsVersion: "2026-12-01",
      });
    });
  });

  describe("given a session that has ended", () => {
    it("is signed out", async () => {
      await expect(accept(createApiReply(401))).resolves.toEqual({
        kind: "signed-out",
      });
    });
  });

  describe("given any other failure", () => {
    it.each([429, 500])("fails on %i", async (status) => {
      await expect(accept(createApiReply(status))).resolves.toEqual({
        kind: "failed",
      });
    });
  });
});
