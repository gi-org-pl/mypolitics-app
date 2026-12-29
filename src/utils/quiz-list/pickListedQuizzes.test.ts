import { describe, expect, it } from "vitest";

import type { QuizListItem } from "@/services/api/schemas/quizListItem";

import { pickListedQuizzes } from "./pickListedQuizzes";

const item = (id: string, project?: string, slug?: string): QuizListItem => ({
  id,
  title: id,
  ...(project ? { project: { id: project } } : {}),
  ...(slug ? { slugs: [slug] } : {}),
});

const pickIds = (items: QuizListItem[]) =>
  pickListedQuizzes(items).map(({ id }) => id);

describe("pickListedQuizzes()", () => {
  describe("given two versions of one quiz", () => {
    it("shows the one with the address, wherever it is in the list", () => {
      expect(
        pickIds([
          item("new", "p"),
          item("other", "q", "other"),
          item("old", "p", "quiz"),
        ]),
      ).toEqual(["other", "old"]);
    });

    it("shows the first when neither has an address", () => {
      expect(pickIds([item("new", "p"), item("old", "p")])).toEqual(["new"]);
    });
  });

  describe("given quizzes without a project", () => {
    it("shows each of them", () => {
      expect(pickIds([item("a"), item("b")])).toEqual(["a", "b"]);
    });
  });
});
