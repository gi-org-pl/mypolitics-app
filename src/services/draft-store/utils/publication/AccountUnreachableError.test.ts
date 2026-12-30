import { describe, expect, it } from "vitest";

import { AccountUnreachableError } from "./AccountUnreachableError";

describe("AccountUnreachableError", () => {
  describe("given an account that did not answer", () => {
    it("is an error told apart by its class and its name", () => {
      const error = new AccountUnreachableError();

      expect(error).toBeInstanceOf(Error);
      expect(error.name).toBe("AccountUnreachableError");
    });
  });
});
