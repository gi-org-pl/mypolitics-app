import { i18n } from "@lingui/core";
import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { getMyQuizMenuItems } from "./getMyQuizMenuItems";

describe("getMyQuizMenuItems()", () => {
  describe("given a draft of this browser", () => {
    it("offers to try it", () => {
      const items = getMyQuizMenuItems(
        createMyQuiz({ id: "d1" }),
        i18n,
        vi.fn(),
      );

      expect(items).toEqual([
        expect.objectContaining({
          key: "try",
          label: "Wypróbuj",
          to: "/editor/d1/try",
        }),
      ]);
    });
  });

  describe("given a quiz of the account", () => {
    it("offers a copy in this browser", () => {
      const onCopy = vi.fn();
      const [item] = getMyQuizMenuItems(
        createMyQuiz({ id: "a1", source: "account", status: "published" }),
        i18n,
        onCopy,
      );

      expect(item).toMatchObject({
        key: "copy",
        label: "Kopia na tym urządzeniu",
      });
      item.onSelect?.();
      expect(onCopy).toHaveBeenCalledWith("a1");
    });
  });
});
