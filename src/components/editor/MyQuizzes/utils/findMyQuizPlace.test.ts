import { describe, expect, it } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { findMyQuizPlace } from "./findMyQuizPlace";

const GROUPS = [
  { front: createMyQuiz({ id: "b" }), earlier: [] },
  {
    front: createMyQuiz({ id: "a3" }),
    earlier: [createMyQuiz({ id: "a2" }), createMyQuiz({ id: "a1" })],
  },
];

const setup = (isOpen: boolean) => {
  const list = document.createElement("ul");

  list.innerHTML = `
    <li><article id="card-b"></article></li>
    <li>
      <article id="card-a3"></article>
      ${isOpen ? `<ul id="versions"><li id="a2"></li><li id="a1"></li></ul>` : ""}
    </li>`;

  return list;
};

describe("findMyQuizPlace()", () => {
  describe("given the newest version of a quiz", () => {
    it.each([
      ["device-b", "card-b"],
      ["device-a3", "card-a3"],
    ])("finds the card of %s", (key, expected) => {
      expect(findMyQuizPlace(setup(true), GROUPS, key)?.id).toBe(expected);
    });
  });

  describe("given an earlier version", () => {
    it("finds its line while the versions are open", () => {
      expect(findMyQuizPlace(setup(true), GROUPS, "device-a1")?.id).toBe("a1");
    });

    it("finds the card of its quiz while they are closed", () => {
      expect(findMyQuizPlace(setup(false), GROUPS, "device-a1")?.id).toBe(
        "card-a3",
      );
    });
  });

  describe("given no version", () => {
    it("finds the list", () => {
      const list = setup(false);

      expect(findMyQuizPlace(list, GROUPS)).toBe(list);
    });
  });

  describe("given a version that is not listed", () => {
    it("finds nothing", () => {
      expect(findMyQuizPlace(setup(true), GROUPS, "device-x")).toBeNull();
    });
  });
});
