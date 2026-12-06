import { describe, expect, it } from "vitest";

import { createMyQuiz } from "./myQuizzes.fixtures";
import { sortMyQuizzes } from "./sortMyQuizzes";

const QUIZZES = [
  createMyQuiz({
    id: "published",
    title: "Samorząd",
    status: "published",
    changedAt: "2026-12-05",
  }),
  createMyQuiz({
    id: "draft-old",
    title: "Żywność",
    status: "draft",
    changedAt: "2026-11-01",
  }),
  createMyQuiz({
    id: "untitled",
    title: undefined,
    status: "draft",
    changedAt: "2026-12-06",
  }),
  createMyQuiz({
    id: "returned",
    title: "Miasto",
    status: "returned",
    changedAt: "2026-10-01",
  }),
  createMyQuiz({
    id: "unlisted",
    title: "Debata",
    status: "unlisted",
    changedAt: "2026-12-04",
  }),
  createMyQuiz({
    id: "in-review",
    title: "Ćwiczenia",
    status: "in-review",
    changedAt: "2026-12-02",
  }),
];

const ids = (sort: Parameters<typeof sortMyQuizzes>[1]) =>
  sortMyQuizzes(QUIZZES, sort).map(({ id }) => id);

describe("sortMyQuizzes()", () => {
  describe("by status", () => {
    it("puts first what needs the author, the newest change first in a status", () => {
      expect(ids("status")).toEqual([
        "returned",
        "untitled",
        "draft-old",
        "in-review",
        "published",
        "unlisted",
      ]);
    });
  });

  describe("by the last change", () => {
    it("puts the newest first", () => {
      expect(ids("changed")).toEqual([
        "untitled",
        "published",
        "unlisted",
        "in-review",
        "draft-old",
        "returned",
      ]);
    });
  });

  describe("by title", () => {
    it("follows the Polish alphabet and puts untitled quizzes last", () => {
      expect(ids("title")).toEqual([
        "in-review",
        "unlisted",
        "returned",
        "published",
        "draft-old",
        "untitled",
      ]);
    });

    it("orders two quizzes of one title by the newest change", () => {
      const twins = [
        createMyQuiz({ id: "older", changedAt: "2026-01-01" }),
        createMyQuiz({ id: "newer", changedAt: "2026-02-01" }),
      ];

      expect(sortMyQuizzes(twins, "title").map(({ id }) => id)).toEqual([
        "newer",
        "older",
      ]);
    });

    it("keeps two untitled quizzes in place", () => {
      const untitled = [
        createMyQuiz({ id: "first", title: undefined }),
        createMyQuiz({ id: "second", title: undefined }),
      ];

      expect(sortMyQuizzes(untitled, "title").map(({ id }) => id)).toEqual([
        "first",
        "second",
      ]);
    });
  });

  it("leaves the given list as it was", () => {
    const before = QUIZZES.map(({ id }) => id);

    sortMyQuizzes(QUIZZES, "title");

    expect(QUIZZES.map(({ id }) => id)).toEqual(before);
  });
});
