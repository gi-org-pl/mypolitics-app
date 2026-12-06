import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { OrientationUses } from "@/types/editor";

import { useUsedPlaces } from "./useUsedPlaces";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const placesOf = (uses: Partial<OrientationUses>) =>
  renderHook(
    () =>
      useUsedPlaces({
        questions: 0,
        answers: 0,
        axes: [],
        modules: [],
        ...uses,
      }),
    { wrapper },
  ).result.current;

describe("useUsedPlaces()", () => {
  describe("given no use", () => {
    it("is no place", () => {
      expect(placesOf({})).toEqual([]);
    });
  });

  describe("given one question, axis and module", () => {
    it("names each in the singular", () => {
      expect(
        placesOf({
          questions: 1,
          answers: 1,
          axes: ["Transport"],
          modules: ["Kompas"],
        }),
      ).toEqual([
        "w 1 pytaniu (1 odpowiedź)",
        "na osi „Transport”",
        "w module Kompas",
      ]);
    });
  });

  describe("given several of each", () => {
    it("names them in the plural, the names listed", () => {
      expect(
        placesOf({
          questions: 2,
          answers: 4,
          axes: ["Transport", "Budżet"],
          modules: ["Kompas", "Ranking"],
        }),
      ).toEqual([
        "w 2 pytaniach (4 odpowiedzi)",
        "na osiach „Transport” i „Budżet”",
        "w modułach Kompas i Ranking",
      ]);
    });
  });
});
