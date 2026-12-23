import { beforeEach, describe, expect, it, vi } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { listedQuizPageLoader } from "./listedQuizPageLoader";
import { listedQuizzesLoader } from "./listedQuizzesLoader";

vi.mock("./listedQuizzesLoader");

const QUIZ = {
  ...getPreparedQuizEntries()[0],
  slug: "new-quiz",
  name: "Nowy quiz",
  description: "Quiz o wodzie.",
};

describe("listedQuizPageLoader()", () => {
  beforeEach(() => {
    vi.mocked(listedQuizzesLoader).mockResolvedValue([QUIZ]);
  });

  describe("given the slug of a listed quiz", () => {
    it("gives the texts of its page", async () => {
      await expect(listedQuizPageLoader("new-quiz")).resolves.toEqual({
        slug: "new-quiz",
        name: "Nowy quiz",
        description: "Quiz o wodzie.",
      });
    });
  });

  describe("given any other address", () => {
    it.each(["other", "NEW-QUIZ", undefined])(
      "gives nothing for %j",
      async (slug) => {
        await expect(listedQuizPageLoader(slug)).resolves.toBeNull();
      },
    );
  });
});
