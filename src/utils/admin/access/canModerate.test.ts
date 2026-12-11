import { describe, expect, it } from "vitest";

import type { Account } from "@/types/auth";

import { canModerate } from "./canModerate";

describe("canModerate()", () => {
  describe("given an admin or a reviewer", () => {
    it.each<[Account["roles"]]>([
      [["ADMIN"]],
      [["CREATOR", "REVIEWER"]],
      [["CREATOR", "REVIEWER", "ADMIN"]],
    ])("opens the panel for %j", (roles) => {
      expect(canModerate(roles)).toBe(true);
    });
  });

  describe("given neither role", () => {
    it.each<[Account["roles"]]>([[[]], [["CREATOR"]]])(
      "keeps the panel closed for %j",
      (roles) => {
        expect(canModerate(roles)).toBe(false);
      },
    );
  });
});
