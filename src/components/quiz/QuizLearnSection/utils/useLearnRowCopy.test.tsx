import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";
import { useLearnRowCopy } from "./useLearnRowCopy";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const getCopy = (kind: QuizLearnRowKind, count = 15) =>
  renderHook(() => useLearnRowCopy(kind, count), { wrapper }).result.current;

describe("useLearnRowCopy()", () => {
  describe.each([
    ["map", "Zobaczysz, gdzie stoisz na mapie poglądów."],
    ["identity", "Poznasz tożsamość, która najlepiej Cię opisuje."],
    ["ranking", "Zobaczysz, co jest Ci najbliższe, i jak daleko do reszty."],
    ["comparison", "Porównasz się ze znajomymi."],
  ] as const)("given the %s row", (kind, title) => {
    it("returns its sentence and a line of explanation", () => {
      const copy = getCopy(kind);

      expect(copy.title).toBe(title);
      expect(copy.text.length).toBeGreaterThan(0);
    });
  });

  describe("given the map row", () => {
    it("names no axis, as every compass has its own", () => {
      expect(getCopy("map").text).toBe(
        "Dwie osie i Twoje miejsce między nimi.",
      );
    });
  });

  describe("given the identity row", () => {
    it("counts the quiz's identities", () => {
      expect(getCopy("identity", 15).text).toBe(
        "Jedna z 15 tożsamości, z opisem i dopasowaniem w procentach.",
      );
    });
  });

  describe("given the identity row of an archetype that is not identities", () => {
    it("speaks of a result and counts the results", () => {
      const copy = renderHook(() => useLearnRowCopy("identity", 4, false), {
        wrapper,
      }).result.current;

      expect(copy).toEqual({
        title: "Poznasz wynik, który najlepiej Cię opisuje.",
        text: "Jeden z 4 wyników, z opisem i dopasowaniem w procentach.",
      });
    });

    it("counts a single result in the singular", () => {
      const copy = renderHook(() => useLearnRowCopy("identity", 1, false), {
        wrapper,
      }).result.current;

      expect(copy.text).toBe(
        "Jeden z 1 wyniku, z opisem i dopasowaniem w procentach.",
      );
    });
  });
});
