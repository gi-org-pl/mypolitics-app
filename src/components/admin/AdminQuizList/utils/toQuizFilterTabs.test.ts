import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { AdminSurvey } from "@/types/admin";

import { toQuizFilterTabs } from "./toQuizFilterTabs";

const translate = (label: MessageDescriptor) => label.message ?? label.id;

const SURVEYS: AdminSurvey[] = [
  { id: "a", title: "A", status: "READY_FOR_REVIEW" },
  { id: "b", title: "B", status: "READY_FOR_REVIEW" },
  { id: "c", title: "C", status: "PUBLISHED" },
];

describe("toQuizFilterTabs()", () => {
  describe("given the list", () => {
    it("is every filter in order, with the count of what waits", () => {
      expect(toQuizFilterTabs(SURVEYS, translate)).toEqual([
        { value: "in-review", label: "Do sprawdzenia (2)" },
        { value: "approved", label: "Opublikowane" },
        { value: "draft", label: "Szkice" },
        { value: "closed", label: "Zamknięte" },
        { value: "all", label: "Wszystkie" },
      ]);
    });
  });

  describe("while the list is read", () => {
    it("has no count", () => {
      expect(toQuizFilterTabs(undefined, translate)[0]).toEqual({
        value: "in-review",
        label: "Do sprawdzenia",
      });
    });
  });
});
