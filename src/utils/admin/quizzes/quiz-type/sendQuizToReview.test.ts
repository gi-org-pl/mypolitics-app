import { type AxiosAdapter, AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { sendQuizToReview } from "./sendQuizToReview";

const SENT = createApiReply(200, {
  surveyId: "s1",
  status: "READY_FOR_REVIEW",
  reviewNote: null,
});

const send = (adapter: AxiosAdapter) =>
  sendQuizToReview(createAccountHttp(adapter), "s1");

describe("sendQuizToReview()", () => {
  describe("given an API that takes the quiz", () => {
    it("sends it once", async () => {
      const adapter = vi.fn<AxiosAdapter>(SENT);

      await expect(send(adapter)).resolves.toBe(true);

      expect(adapter).toHaveBeenCalledTimes(1);
      expect(JSON.parse(adapter.mock.calls[0][0].data)).toEqual({
        status: "READY_FOR_REVIEW",
      });
    });
  });

  describe("given no answer the first time", () => {
    it("sends it once more", async () => {
      const adapter = vi
        .fn<AxiosAdapter>(SENT)
        .mockImplementationOnce(createApiError(AxiosError.ERR_NETWORK));

      await expect(send(adapter)).resolves.toBe(true);

      expect(adapter).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a refusal", () => {
    it("does not ask again", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(409, {}));

      await expect(send(adapter)).resolves.toBe(false);

      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });
});
