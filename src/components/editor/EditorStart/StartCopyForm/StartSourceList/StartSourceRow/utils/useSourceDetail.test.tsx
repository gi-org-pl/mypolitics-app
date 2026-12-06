import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { StartSource } from "../../../../EditorStart.types";
import { useSourceDetail } from "./useSourceDetail";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const detail = (source: Pick<StartSource, "kind" | "counts">) =>
  renderHook(
    () => useSourceDetail({ key: "k", ref: "r", title: "T", ...source }),
    { wrapper },
  ).result.current;

describe("useSourceDetail()", () => {
  describe("given the sample", () => {
    it("names its origin and counts questions, orientations and axes", () => {
      expect(
        detail({
          kind: "sample",
          counts: { questions: 6, orientations: 20, axes: 3 },
        }),
      ).toBe("wzór od myPolitics · 6 pytań · 20 orientacji · 3 osie");
    });
  });

  describe("given a public quiz with no counts", () => {
    it("names its origin only", () => {
      expect(detail({ kind: "quiz" })).toBe("quiz myPolitics");
    });
  });

  describe("given a draft with counts and no axes", () => {
    it("counts questions and orientations only", () => {
      expect(
        detail({ kind: "draft", counts: { questions: 1, orientations: 2 } }),
      ).toBe("1 pytanie · 2 orientacje");
    });
  });

  describe("given a draft with no counts", () => {
    it("has no detail", () => {
      expect(detail({ kind: "draft" })).toBe("");
    });
  });

  describe.each([
    [0, "0 pytań", "0 orientacji", "0 osi"],
    [1, "1 pytanie", "1 orientacja", "1 oś"],
    [2, "2 pytania", "2 orientacje", "2 osie"],
    [5, "5 pytań", "5 orientacji", "5 osi"],
    [22, "22 pytania", "22 orientacje", "22 osie"],
  ])("given %i of each", (count, questions, orientations, axes) => {
    it("uses the Polish plural of each noun", () => {
      expect(
        detail({
          kind: "draft",
          counts: { questions: count, orientations: count, axes: count },
        }),
      ).toBe(`${questions} · ${orientations} · ${axes}`);
    });
  });
});
