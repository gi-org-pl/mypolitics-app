import { describe, expect, it } from "vitest";

import { toSignInMethodName } from "./toSignInMethodName";

const translate = (label: { message?: string }) => label.message ?? "";

describe("toSignInMethodName()", () => {
  describe("given a method the app knows", () => {
    it("names it", () => {
      expect(toSignInMethodName("google", translate, "Inny")).toBe("Google");
      expect(toSignInMethodName("password", translate, "Inny")).toBe("Hasło");
    });
  });

  describe("given no method", () => {
    it("uses the fallback", () => {
      expect(toSignInMethodName(undefined, translate, "Inny")).toBe("Inny");
    });
  });
});
