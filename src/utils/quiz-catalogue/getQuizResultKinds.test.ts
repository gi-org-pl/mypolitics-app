import { describe, expect, it } from "vitest";

import type { QuizOrientation } from "@/types/orientation";

import { getQuizResultKinds } from "./getQuizResultKinds";

const orientation = (
  type: QuizOrientation["type"],
  isHidden?: boolean,
): QuizOrientation => ({ id: `${type}-${isHidden}`, type, isHidden });

describe("getQuizResultKinds()", () => {
  describe("given parties, ideologies and identities in any order", () => {
    it("names each kind once, identities first", () => {
      expect(
        getQuizResultKinds([
          orientation("party"),
          orientation("ideology"),
          orientation("identity"),
          orientation("party"),
        ]),
      ).toEqual(["identity", "ideology", "party"]);
    });
  });

  describe("given people", () => {
    it("names them candidates", () => {
      expect(getQuizResultKinds([orientation("person")])).toEqual([
        "candidate",
      ]);
    });
  });

  describe("given hidden orientations and types nobody is matched with", () => {
    it("leaves them out", () => {
      expect(
        getQuizResultKinds([
          orientation("party", true),
          orientation("compass"),
          orientation("other"),
        ]),
      ).toEqual([]);
    });
  });
});
