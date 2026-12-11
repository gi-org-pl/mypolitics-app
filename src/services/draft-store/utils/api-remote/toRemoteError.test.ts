import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { toRemoteError } from "./toRemoteError";

const replyWith = (status: number, data: unknown = {}) =>
  new AxiosError(
    "failed",
    AxiosError.ERR_BAD_REQUEST,
    undefined,
    {},
    { status, statusText: "", headers: {}, config: {} as never, data },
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

  describe("given the refusal to remove what a question or an axis uses", () => {
    it.each([
      { questionIds: ["q1"], axisIds: [] },
      { questionIds: [], axisIds: ["a1"] },
      { questionIds: ["q1"] },
    ])("names it in-use for %j", (context) => {
      expect(
        toRemoteError(
          replyWith(409, {
            statusCode: 409,
            message: "Orientation is still used by questions or axes.",
            context,
          }),
        ),
      ).toBe("in-use");
    });

    it("keeps another conflict not-draft", () => {
      expect(
        toRemoteError(
          replyWith(409, {
            statusCode: 409,
            message: "Orientation with this ID already exists.",
            context: { id: "o1" },
          }),
        ),
      ).toBe("not-draft");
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
