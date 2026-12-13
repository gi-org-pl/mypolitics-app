import { describe, expect, it } from "vitest";

import { OwnershipError } from "./OwnershipError";

describe("OwnershipError", () => {
  describe("given a survey that is not the sender's draft", () => {
    it("is an error that names the survey", () => {
      const error = new OwnershipError("s1");

      expect(error).toBeInstanceOf(Error);
      expect(error.name).toBe("OwnershipError");
      expect(error.message).toBe("The survey s1 is not the sender's draft");
    });
  });
});
