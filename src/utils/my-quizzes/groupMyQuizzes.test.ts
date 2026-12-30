import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";

import { groupMyQuizzes } from "./groupMyQuizzes";
import { createMyQuiz } from "./myQuizzes.fixtures";

// A quiz of the account made on that day of the month from another one.
const createVersion = (
  id: string,
  day: string,
  previousVersionId?: string,
  overrides: Partial<MyQuiz> = {},
) =>
  createMyQuiz({
    id,
    source: "account",
    version: {
      id,
      previousVersionId,
      createdAt: `2026-12-${day}T09:00:00.000Z`,
    },
    ...overrides,
  });

const toIds = (quizzes: readonly MyQuiz[]) =>
  groupMyQuizzes(quizzes).map(({ front, earlier }) => [
    front.id,
    ...earlier.map(({ id }) => id),
  ]);

describe("groupMyQuizzes()", () => {
  describe("given versions of one quiz among others", () => {
    it("makes one entry of them, the newest version in front", () => {
      expect(
        toIds([
          createVersion("a1", "01"),
          createVersion("b1", "02"),
          createVersion("a3", "05", "a2"),
          createVersion("a2", "03", "a1"),
        ]),
      ).toEqual([["a3", "a2", "a1"], ["b1"]]);
    });
  });

  describe("given an earlier version changed after the newest was made", () => {
    it("keeps the version made last in front", () => {
      expect(
        toIds([
          createVersion("a1", "01", undefined, {
            changedAt: "2026-12-30T09:00:00.000Z",
          }),
          createVersion("a2", "03", "a1", {
            changedAt: "2026-12-03T09:00:00.000Z",
          }),
        ]),
      ).toEqual([["a2", "a1"]]);
    });
  });

  describe("given quizzes with the same title", () => {
    it("keeps them apart", () => {
      expect(
        toIds([
          createVersion("a1", "01", undefined, { title: "Klimat" }),
          createVersion("b1", "02", undefined, { title: "Klimat" }),
        ]),
      ).toEqual([["a1"], ["b1"]]);
    });
  });

  describe("given a draft of this browser that is no version", () => {
    it("keeps it apart from the quiz whose id it has", () => {
      expect(
        groupMyQuizzes([
          createMyQuiz({ id: "a1" }),
          createVersion("a1", "01"),
        ]).map(({ front, earlier }) => [front.source, earlier.length]),
      ).toEqual([
        ["device", 0],
        ["account", 0],
      ]);
    });
  });

  describe("given a draft of this browser read from a published quiz", () => {
    it("puts it in front of that quiz", () => {
      const draft = createMyQuiz({
        id: "a1",
        version: {
          id: "device-a1",
          previousVersionId: "a1",
          createdAt: "2026-12-04T09:00:00.000Z",
        },
      });
      const published = createVersion("a1", "01", undefined, {
        status: "published",
      });

      expect(groupMyQuizzes([published, draft])).toEqual([
        { front: draft, earlier: [published], live: published },
      ]);
    });
  });

  describe("given a draft made on a device whose clock is behind", () => {
    it("still puts it in front of the quiz it was read from", () => {
      const draft = createMyQuiz({
        id: "a2",
        version: {
          id: "device-a2",
          previousVersionId: "a2",
          createdAt: "2025-01-01T09:00:00.000Z",
        },
      });
      const quizzes = [
        createVersion("a1", "01", undefined, { status: "replaced" }),
        createVersion("a2", "03", "a1", { status: "published" }),
        draft,
      ];

      expect(groupMyQuizzes(quizzes)[0].front).toBe(draft);
      expect(toIds(quizzes)).toEqual([["a2", "a2", "a1"]]);
    });
  });

  describe("given which version people take", () => {
    it.each(["published", "unlisted"] as const)(
      "names the %s one",
      (status) => {
        const [group] = groupMyQuizzes([
          createVersion("a1", "01", undefined, { status: "replaced" }),
          createVersion("a2", "02", "a1", { status }),
          createVersion("a3", "03", "a2", { status: "in-review" }),
        ]);

        expect(group.front.id).toBe("a3");
        expect(group.live?.id).toBe("a2");
      },
    );

    it("names none when no version is published", () => {
      expect(groupMyQuizzes([createVersion("a1", "01")])[0].live).toBe(
        undefined,
      );
    });
  });
});
