import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useSampleStatements } from "./useSampleStatements";

describe("useSampleStatements", () => {
  describe("given the name of an orientation", () => {
    it("is different statements, each speaking for it", () => {
      const { result } = renderHookWithI18n(() => useSampleStatements());
      const statements = result.current("Lew");

      expect(new Set(statements).size).toBe(3);
      expect(statements.every((text) => text.includes("„Lew”"))).toBe(true);
    });
  });
});
