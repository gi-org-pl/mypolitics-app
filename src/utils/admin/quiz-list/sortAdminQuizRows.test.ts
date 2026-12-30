import { describe, expect, it } from "vitest";

import type { AdminQuizListRow, AdminQuizSort } from "@/types/admin-quizzes";

import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { sortAdminQuizRows } from "./sortAdminQuizRows";

const rowOf = (title: string, day: string, takers?: number) => {
  const front = createAdminQuiz({
    id: title,
    title,
    createdAt: `2026-12-${day}T10:00:00.000Z`,
  });

  return {
    front,
    project: { key: title, versions: [front], hasNewVersion: false, takers },
  } satisfies AdminQuizListRow;
};

const ROWS = [
  rowOf("Zebra", "02", 10),
  rowOf("Łódź", "04"),
  rowOf("Lublin", "01", 900),
  rowOf("Mazury", "03", 10),
];

describe("sortAdminQuizRows()", () => {
  describe("given each order", () => {
    it.each<[AdminQuizSort, string[]]>([
      ["newest", ["Łódź", "Mazury", "Zebra", "Lublin"]],
      ["oldest", ["Lublin", "Zebra", "Mazury", "Łódź"]],
      ["most-solved", ["Lublin", "Mazury", "Zebra", "Łódź"]],
      ["least-solved", ["Mazury", "Zebra", "Lublin", "Łódź"]],
      ["title", ["Lublin", "Łódź", "Mazury", "Zebra"]],
      ["title-desc", ["Zebra", "Mazury", "Łódź", "Lublin"]],
    ])("orders by %s, the newest first among equals", (sort, titles) => {
      expect(
        sortAdminQuizRows(ROWS, sort, "pl").map(({ front }) => front.title),
      ).toEqual(titles);
    });
  });
});
