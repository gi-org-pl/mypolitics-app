import { describe, expect, it } from "vitest";

import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";

import { toQuizListEntry } from "./toQuizListEntry";

const read = (item: object) =>
  toQuizListEntry(
    quizListItemSchema.parse({ id: "survey", title: "Nowy quiz", ...item }),
  );

describe("toQuizListEntry()", () => {
  describe("given a new quiz the app knows nothing of", () => {
    it("draws its card from what the API says", () => {
      expect(
        read({
          description: "O czym jest",
          questionCount: 12,
          averageFinishTime: 4,
          createdAt: "2026-12-21T10:00:00.000Z",
          tags: ["listing", "hero", "history", "unknown", 5],
          slugs: ["new-quiz"],
          project: { id: "project", totalSolvedSurveys: 3 },
          orientations: [
            {
              id: "a",
              type: "IDEOLOGY",
              generalName: "Ideologia",
              logoUrl: "https://example.test/a.png",
              color: "#112233",
            },
          ],
        }),
      ).toEqual({
        surveyId: "survey",
        hasDetails: true,
        slug: "new-quiz",
        projectId: "project",
        name: "Nowy quiz",
        description: "O czym jest",
        category: "social",
        tags: ["history"],
        specialTags: ["listing", "hero"],
        questionCount: 12,
        minutes: 4,
        takers: 3,
        publishedAt: "2026-12-21T10:00:00.000Z",
        colors: ["#112233"],
        resultKinds: ["ideology"],
        orientations: [
          {
            name: "Ideologia",
            color: "#112233",
            imageUrl: "https://example.test/a.png",
          },
        ],
      });
    });
  });

  describe("given a completion rate and a rating of its project", () => {
    it("carries both for the score", () => {
      expect(
        read({
          project: { id: "a", completionRate: 0.7, averageRating: 8.5 },
        }),
      ).toMatchObject({ completionRate: 0.7, rating: 8.5 });
    });

    it("leaves out what is not one", () => {
      const entry = read({
        project: { id: "a", completionRate: 70, averageRating: null },
      });

      expect(entry).toMatchObject({ projectId: "a" });
      expect(entry).not.toHaveProperty("completionRate");
      expect(entry).not.toHaveProperty("rating");
    });
  });

  describe("given the bare minimum", () => {
    it("is addressed by its identifier and leaves out what is not known", () => {
      expect(read({})).toEqual({
        surveyId: "survey",
        hasDetails: false,
        slug: "survey",
        name: "Nowy quiz",
        category: "social",
        tags: [],
        specialTags: [],
        questionCount: 0,
        colors: [],
        resultKinds: [],
        orientations: [],
      });
    });
  });

  describe("given a quiz without a slug", () => {
    it("is addressed by its identifier, whatever its project", () => {
      expect(
        read({ project: { id: "5ab50822-e95e-4c7c-a1d6-14aceb68f108" } }).slug,
      ).toBe("survey");
    });
  });

  describe("given the topic of elections", () => {
    it("is an electoral quiz", () => {
      expect(read({ tags: ["elections"] }).category).toBe("electoral");
    });
  });

  describe("given the tags of the programmes that paid for the quiz", () => {
    it("is on no list and in no filter because of them", () => {
      const entry = read({ tags: ["funding-fm", "funding-proo"] });

      expect(entry.tags).toEqual([]);
      expect(entry.specialTags).toEqual([]);
    });

    it("carries them apart, for the share image of the quiz", () => {
      expect(
        read({ tags: ["history", "funding-fm", "funding-proo"] }).fundingTags,
      ).toEqual(["funding-fm", "funding-proo"]);
      expect(read({ tags: ["history"] })).not.toHaveProperty("fundingTags");
    });

    it("keeps its other tags", () => {
      const entry = read({ tags: ["funding-fm", "edu-programme", "history"] });

      expect(entry.tags).toEqual(["history"]);
      expect(entry.specialTags).toEqual(["edu-programme"]);
    });
  });

  describe("given a quiz solved on the old site", () => {
    it("adds those solutions to the ones the API counts", () => {
      expect(
        read({
          slugs: ["test-filozoficzny"],
          project: { id: "project", totalSolvedSurveys: 5 },
        }).takers,
      ).toBe(LEGACY_QUIZ_TAKERS["test-filozoficzny"] + 5);
      expect(read({ slugs: ["test-filozoficzny"] }).takers).toBe(
        LEGACY_QUIZ_TAKERS["test-filozoficzny"],
      );
    });
  });

  describe("given a quiz whose day the API does not know", () => {
    it("has its details and no day", () => {
      const entry = read({ createdAt: null });

      expect(entry.hasDetails).toBe(true);
      expect(entry).not.toHaveProperty("publishedAt");
    });
  });

  describe("given the logo of the quiz", () => {
    it("draws an SVG the quiz names, from the app's own image host", () => {
      expect(
        read({
          slugs: ["new-quiz"],
          logoUrl:
            "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/v2/new.svg",
        }).logoUrl,
      ).toBe("https://files.mypolitics.pl/frontend/public/v2/new.svg");
    });

    it("draws no logo for a file that is not an SVG, such as a promotional picture", () => {
      expect(
        read({
          slugs: ["new-quiz"],
          logoUrl: "https://files.mypolitics.pl/frontend/public/v2/promo.png",
        }),
      ).not.toHaveProperty("logoUrl");
    });

    it("prefers the quiz's own SVG to the logo the app keeps for its slug", () => {
      expect(
        read({
          slugs: ["wyborczy-2023"],
          logoUrl:
            "https://assets.mypolitics.pl/assets/library/own.12345678.svg",
        }).logoUrl,
      ).toBe("https://assets.mypolitics.pl/assets/library/own.12345678.svg");
    });

    it("falls back to the logo the app keeps for its slug while the quiz's file is no SVG", () => {
      expect(
        read({
          slugs: ["wyborczy-2023"],
          logoUrl: "https://files.mypolitics.pl/mypolitics2/public-w23.png",
        }).logoUrl,
      ).toEqual(expect.stringContaining("quiz-logo-wyborczy-2023"));
    });
  });

  describe("given the kinds of result read from the modules of the quiz", () => {
    it("draws them in place of those of its orientations", () => {
      expect(
        read({
          slugs: ["new-quiz"],
          resultKinds: ["candidate"],
          orientations: [{ id: "a", type: "PARTY", generalName: "Jedna" }],
        }).resultKinds,
      ).toEqual(["candidate"]);
    });

    it("keeps an empty list: a quiz whose modules name no kind matches no kind", () => {
      expect(
        read({
          slugs: ["new-quiz"],
          resultKinds: [],
          orientations: [{ id: "a", type: "PARTY", generalName: "Jedna" }],
        }).resultKinds,
      ).toEqual([]);
    });

    it("reads them from the orientations when the modules were not read", () => {
      expect(
        read({
          slugs: ["new-quiz"],
          orientations: [{ id: "a", type: "PARTY", generalName: "Jedna" }],
        }).resultKinds,
      ).toEqual(["party"]);
    });
  });
});
