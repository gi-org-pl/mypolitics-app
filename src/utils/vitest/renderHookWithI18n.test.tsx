import { useLingui } from "@lingui/react/macro";
import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "./renderHookWithI18n";

const useGreeting = ({ name }: { name: string }): string => {
  const { t } = useLingui();

  return t({ id: "greeting", message: `Cześć, ${name}` });
};

describe("renderHookWithI18n", () => {
  describe("given a hook that needs the language", () => {
    it("runs it with its props, and again with new ones", () => {
      const { result, rerender } = renderHookWithI18n(useGreeting, {
        name: "Ala",
      });

      expect(result.current).toBe("Cześć, Ala");

      rerender({ name: "Ola" });

      expect(result.current).toBe("Cześć, Ola");
    });
  });
});
