import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers as createHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";

import { getMyQuizMenuItems } from "./getMyQuizMenuItems";

const labels = (quiz: MyQuiz) =>
  getMyQuizMenuItems(quiz, i18n, createHandlers()).map(({ label }) => label);

const select = (quiz: MyQuiz, key: string) => {
  const handlers = createHandlers();
  const item = getMyQuizMenuItems(quiz, i18n, handlers).find(
    (entry) => entry.key === key,
  );

  item?.onSelect?.();

  return handlers;
};

const DEVICE_DRAFT = createMyQuiz({ id: "d1" });
const DEVICE_WAITING = createMyQuiz({ id: "d2", status: "in-review" });
const DEVICE_PUBLISHED = createMyQuiz({
  id: "d3",
  status: "published",
  publishedId: "a1",
  address: "woda",
});
const account = (status: MyQuiz["status"]) =>
  createMyQuiz({ id: "a1", source: "account", status });

describe("getMyQuizMenuItems()", () => {
  describe.each([
    [
      "a draft of this browser",
      DEVICE_DRAFT,
      ["Wypróbuj", "Duplikuj", "Eksportuj do pliku", "Usuń"],
    ],
    [
      "a draft of this browser waiting for review",
      DEVICE_WAITING,
      [
        "Wypróbuj",
        "Wycofaj ze sprawdzania",
        "Duplikuj",
        "Eksportuj do pliku",
        "Usuń",
      ],
    ],
    [
      "a draft of this browser that is a published quiz of the account",
      DEVICE_PUBLISHED,
      [
        "Otwórz stronę quizu",
        "Edytuj jako nową wersję",
        "Wypróbuj",
        "Duplikuj",
        "Eksportuj do pliku",
        "Usuń",
      ],
    ],
    [
      "a published draft of this browser while the account's list is missing",
      createMyQuiz({ id: "d3", status: "published" }),
      ["Wypróbuj", "Duplikuj", "Eksportuj do pliku", "Usuń"],
    ],
    [
      "an older version kept in this browser",
      createMyQuiz({ ...DEVICE_PUBLISHED, status: "replaced" }),
      ["Wypróbuj", "Duplikuj", "Eksportuj do pliku", "Usuń"],
    ],
    [
      "a draft of the account",
      account("draft"),
      ["Wyślij do sprawdzenia", "Kopia na tym urządzeniu", "Usuń"],
    ],
    [
      "a returned quiz",
      account("returned"),
      ["Wyślij ponownie", "Kopia na tym urządzeniu", "Usuń"],
    ],
    [
      "a quiz of the account waiting for review",
      account("in-review"),
      ["Wycofaj ze sprawdzania", "Kopia na tym urządzeniu"],
    ],
    [
      "a published quiz",
      account("published"),
      ["Edytuj jako nową wersję", "Kopia na tym urządzeniu"],
    ],
    [
      "a quiz reachable only by its link",
      account("unlisted"),
      ["Edytuj jako nową wersję", "Kopia na tym urządzeniu"],
    ],
    ["a rejected quiz", account("rejected"), ["Kopia na tym urządzeniu"]],
    ["a removed quiz", account("removed"), ["Kopia na tym urządzeniu"]],
    ["an older version", account("replaced"), ["Kopia na tym urządzeniu"]],
  ])("given %s", (_, quiz, expected) => {
    it(`offers ${expected.join(", ")}`, () => {
      expect(labels(quiz)).toEqual(expected);
    });
  });

  describe("given a published quiz with the address of its page", () => {
    it.each(["published", "unlisted"] as const)(
      "opens the page first (%s)",
      (status) => {
        const [item] = getMyQuizMenuItems(
          createMyQuiz({
            id: "a1",
            source: "account",
            status,
            address: "woda",
          }),
          i18n,
          createHandlers(),
        );

        expect(item).toMatchObject({
          key: "open",
          label: "Otwórz stronę quizu",
          to: "/quizzes/woda",
        });
      },
    );
  });

  describe("given a draft of this browser", () => {
    it("tries it as a taker sees it", () => {
      const [item] = getMyQuizMenuItems(DEVICE_DRAFT, i18n, createHandlers());

      expect(item).toMatchObject({ key: "try", to: "/editor/d1/try" });
    });

    it("marks deleting as dangerous and asks the handler", () => {
      const items = getMyQuizMenuItems(DEVICE_DRAFT, i18n, createHandlers());

      expect(items.find(({ key }) => key === "delete")?.isDanger).toBe(true);
      expect(select(DEVICE_DRAFT, "delete").onDelete).toHaveBeenCalledWith(
        DEVICE_DRAFT,
      );
    });

    it.each([
      ["duplicate", "onDuplicate"],
      ["export", "onExport"],
    ] as const)("hands %s the quiz's id", (key, handler) => {
      expect(select(DEVICE_DRAFT, key)[handler]).toHaveBeenCalledWith("d1");
    });
  });

  describe("given a draft of this browser that is a published quiz", () => {
    it("opens the page of the published quiz", () => {
      expect(
        getMyQuizMenuItems(DEVICE_PUBLISHED, i18n, createHandlers())[0],
      ).toMatchObject({ key: "open", to: "/quizzes/woda" });
    });

    it("edits it as a new version", () => {
      expect(
        select(DEVICE_PUBLISHED, "new-version").onNewVersion,
      ).toHaveBeenCalledWith(DEVICE_PUBLISHED);
    });
  });

  describe("given a quiz waiting for review", () => {
    it("takes it back", () => {
      expect(
        select(DEVICE_WAITING, "withdraw").onWithdraw,
      ).toHaveBeenCalledWith(DEVICE_WAITING);
    });
  });

  describe("given a quiz of the account", () => {
    it("sends a draft for review", () => {
      const quiz = account("draft");

      expect(select(quiz, "send").onSend).toHaveBeenCalledWith(quiz);
    });

    it("edits a published one as a new version", () => {
      const quiz = account("published");

      expect(select(quiz, "new-version").onNewVersion).toHaveBeenCalledWith(
        quiz,
      );
    });

    it("deletes a draft of the account, asking first", () => {
      const quiz = account("returned");

      expect(select(quiz, "delete").onDelete).toHaveBeenCalledWith(quiz);
    });

    it("copies it into this browser", () => {
      expect(select(account("published"), "copy").onCopy).toHaveBeenCalledWith(
        "a1",
      );
    });
  });
});
