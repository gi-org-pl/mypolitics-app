import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";

import { readAdminQuizFilters } from "./readAdminQuizFilters";

const read = (query: string) =>
  readAdminQuizFilters(new URLSearchParams(query));

describe("readAdminQuizFilters()", () => {
  describe("given every parameter", () => {
    it("reads them", () => {
      expect(
        read(
          "status=approved&q=gmina&topic=history,politics&mark=listing&type=official&missing=address,topic&sort=most-solved&page=3",
        ),
      ).toEqual({
        tab: "approved",
        query: "gmina",
        topics: ["politics", "history"],
        specialTags: ["listing"],
        types: ["OFFICIAL"],
        gaps: ["address", "topic"],
        sort: "most-solved",
        page: 3,
      });
    });
  });

  describe("given none, or values the list does not have", () => {
    it.each([
      "",
      "status=new&topic=sport&mark=x&type=x&missing=x&sort=x&page=0",
      "page=1.5",
    ])("is the default (%s)", (query) => {
      expect(read(query)).toEqual(DEFAULT_ADMIN_QUIZ_FILTERS);
    });
  });

  describe("given a link of an earlier version", () => {
    it("reads its topic", () => {
      expect(read("temat=history").topics).toEqual(["history"]);
    });
  });
});
