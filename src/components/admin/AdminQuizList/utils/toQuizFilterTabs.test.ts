import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { toQuizFilterTabs } from "./toQuizFilterTabs";

const translate = (label: MessageDescriptor) => label.message ?? label.id;

describe("toQuizFilterTabs()", () => {
  describe("given how many quizzes wait", () => {
    it("is every filter in order, with the count of what waits", () => {
      expect(toQuizFilterTabs(2, translate)).toEqual([
        { value: "in-review", label: "Do sprawdzenia (2)" },
        { value: "approved", label: "Opublikowane" },
        { value: "draft", label: "Szkice" },
        { value: "closed", label: "Zamknięte" },
        { value: "all", label: "Wszystkie" },
      ]);
    });

    it("counts none as 0", () => {
      expect(toQuizFilterTabs(0, translate)[0].label).toBe(
        "Do sprawdzenia (0)",
      );
    });
  });

  describe("while the count is not known", () => {
    it("has no count", () => {
      expect(toQuizFilterTabs(undefined, translate)[0]).toEqual({
        value: "in-review",
        label: "Do sprawdzenia",
      });
    });
  });
});
