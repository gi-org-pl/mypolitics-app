import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { AdminQuizVersion } from "@/types/admin-versions";

import { toVersionItem } from "./toVersionItem";

const VERSION: AdminQuizVersion = {
  id: "quiz-2",
  number: 2,
  status: "PUBLISHED",
  previousVersionId: "quiz-1",
  createdAt: "2026-12-01T12:00:00.000Z",
  isLive: false,
};

describe("toVersionItem()", () => {
  describe("given a published version that is not the live one", () => {
    it("names its status and leads to its review", () => {
      expect(toVersionItem(VERSION, "quiz-1", i18n)).toMatchObject({
        label: "Wersja 2",
        detail: "1.12.2026 · Opublikowany",
        to: "/admin/quizzes/quiz-2",
        isCurrent: false,
      });
    });
  });

  describe("given the live version", () => {
    it("says that it is the live one", () => {
      expect(
        toVersionItem({ ...VERSION, isLive: true }, "quiz-2", i18n),
      ).toMatchObject({ detail: "1.12.2026 · Aktualna", isCurrent: true });
    });
  });

  describe("given a date that cannot be read", () => {
    it("shows the status alone", () => {
      expect(
        toVersionItem({ ...VERSION, createdAt: "?" }, "quiz-1", i18n).detail,
      ).toBe("Opublikowany");
    });
  });
});
