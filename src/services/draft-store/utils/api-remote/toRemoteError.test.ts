import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { toRemoteError } from "./toRemoteError";

const replyWith = (status: number) =>
  new AxiosError(
    "failed",
    AxiosError.ERR_BAD_REQUEST,
    undefined,
    {},
    { status, statusText: "", headers: {}, config: {} as never, data: {} },
  );

describe("toRemoteError()", () => {
  describe("given a reply of the API", () => {
    it.each([
      [401, "signed-out"],
      [403, "forbidden"],
      [409, "not-draft"],
      [400, "refused"],
      [404, "refused"],
      [500, "unreachable"],
      [503, "unreachable"],
    ])("names %i as %s", (status, expected) => {
      expect(toRemoteError(replyWith(status))).toBe(expected);
    });
  });

  describe("given no reply", () => {
    it("is unreachable for a failed request", () => {
      expect(
        toRemoteError(new AxiosError("down", AxiosError.ERR_NETWORK)),
      ).toBe("unreachable");
    });

    it("is refused for an error that is not a request's", () => {
      expect(toRemoteError(new Error("own check"))).toBe("refused");
      expect(toRemoteError("text")).toBe("refused");
    });
  });
});
