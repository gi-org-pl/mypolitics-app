import axios, {
  AxiosError,
  AxiosHeaders,
  type InternalAxiosRequestConfig,
} from "axios";
import { describe, expect, it } from "vitest";

import { toMockReply } from "./toMockReply";

const config = (
  validateStatus?: InternalAxiosRequestConfig["validateStatus"],
): InternalAxiosRequestConfig => ({
  headers: new AxiosHeaders(),
  url: "/v1/survey/a",
  validateStatus,
});

const acceptSuccess = (status: number) => status >= 200 && status < 300;

describe("toMockReply", () => {
  describe("given a status the request accepts", () => {
    it("resolves with the body as JSON text, the status and the request", async () => {
      const request = config(acceptSuccess);

      await expect(
        toMockReply(request, 200, { title: "Quiz" }),
      ).resolves.toMatchObject({
        data: '{"title":"Quiz"}',
        status: 200,
        config: request,
      });
    });

    it("accepts any status when the request says nothing", async () => {
      await expect(toMockReply(config(), 404, null)).resolves.toMatchObject({
        status: 404,
      });
    });
  });

  describe("given a status the request does not accept", () => {
    it("rejects a client error as Axios does, with the reply", async () => {
      const error = await toMockReply(config(acceptSuccess), 409, {
        statusCode: 409,
      }).catch((reason: unknown) => reason);

      expect(axios.isAxiosError(error)).toBe(true);
      expect(error).toMatchObject({
        code: AxiosError.ERR_BAD_REQUEST,
        response: { status: 409, data: '{"statusCode":409}' },
      });
    });

    it("rejects a server error as Axios does", async () => {
      await expect(
        toMockReply(config(acceptSuccess), 500, {}),
      ).rejects.toMatchObject({
        code: AxiosError.ERR_BAD_RESPONSE,
        response: { status: 500 },
      });
    });
  });

  describe("given a reply read by Axios", () => {
    it("is read into an object", async () => {
      const client = axios.create({
        adapter: (request) => toMockReply(request, 200, { title: "Quiz" }),
      });

      await expect(client.get("/v1/survey/a")).resolves.toMatchObject({
        data: { title: "Quiz" },
      });
    });
  });
});
