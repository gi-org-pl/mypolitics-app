import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { toAccountRoleNames } from "./toAccountRoleNames";

const translate = (label: MessageDescriptor) => label.message ?? "";

describe("toAccountRoleNames()", () => {
  describe("given roles in any order", () => {
    it("names them, the widest first", () => {
      expect(toAccountRoleNames(["CREATOR", "ADMIN"], translate)).toBe(
        "Administrator, Autor",
      );
    });
  });

  describe("given no role the app knows", () => {
    it("is empty", () => {
      expect(toAccountRoleNames([], translate)).toBe("");
    });
  });
});
