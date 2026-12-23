import { useLingui } from "@lingui/react";
import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "./renderHookWithI18n";

const useNameWithLocale = ({ name }: { name: string }): string => {
  const { i18n } = useLingui();

  return `${name}: ${i18n.locale}`;
};

describe("renderHookWithI18n", () => {
  describe("given a hook that needs the language", () => {
    it("runs it with its props, and again with new ones", () => {
      const { result, rerender } = renderHookWithI18n(useNameWithLocale, {
        name: "Ala",
      });

      expect(result.current).toBe("Ala: pl");

      rerender({ name: "Ola" });

      expect(result.current).toBe("Ola: pl");
    });
  });
});
